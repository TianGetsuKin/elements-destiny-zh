# Run in PowerShell 7 with the *local* reference directory prepared by BepInEx.
# Reads assemblies from that directory, writes a separate build artifact only.
param(
    [Parameter(Mandatory=$true)][string]$ReferenceRoot,
    [Parameter(Mandatory=$true)][string]$OutputFile
)
$ErrorActionPreference='Stop'
$root=(Resolve-Path -LiteralPath $ReferenceRoot).Path
if ([IO.Path]::GetExtension($OutputFile) -ne '.dll') { throw 'Choose a new .dll output file.' }
$dst=[IO.Path]::GetFullPath($OutputFile, (Get-Location).Path)
if (Test-Path -LiteralPath $dst) { throw 'Refusing to replace an existing file.' }
Add-Type -Path (Join-Path $PSHOME 'Microsoft.CodeAnalysis.dll')
Add-Type -Path (Join-Path $PSHOME 'Microsoft.CodeAnalysis.CSharp.dll')
$refs=[Collections.Generic.List[Microsoft.CodeAnalysis.MetadataReference]]::new()
foreach ($dir in 'dotnet','BepInEx/core','BepInEx/interop') {
    foreach ($file in Get-ChildItem -LiteralPath (Join-Path $root $dir) -File -Filter '*.dll') {
        try { [void][Reflection.AssemblyName]::GetAssemblyName($file.FullName) }
        catch [System.BadImageFormatException] { continue }
        $refs.Add([Microsoft.CodeAnalysis.MetadataReference]::CreateFromFile($file.FullName))
    }
}
$code=[IO.File]::ReadAllText((Join-Path $PSScriptRoot 'EDLanguages.cs'))
$trees=[Microsoft.CodeAnalysis.SyntaxTree[]]@([Microsoft.CodeAnalysis.CSharp.CSharpSyntaxTree]::ParseText($code))
$opts=[Microsoft.CodeAnalysis.CSharp.CSharpCompilationOptions]::new([Microsoft.CodeAnalysis.OutputKind]::DynamicallyLinkedLibrary)
$job=[Microsoft.CodeAnalysis.CSharp.CSharpCompilation]::Create('EDLanguages',$trees,$refs,$opts)
$buf=[IO.MemoryStream]::new()
try {
    $result=$job.Emit($buf)
    $result.Diagnostics | Where-Object { $_.Severity -ne 'Hidden' } | ForEach-Object { $_.ToString() }
    if (!$result.Success) { throw 'Compile failed' }
    $stream=[IO.File]::Open($dst, [IO.FileMode]::CreateNew)
    try { $buf.WriteTo($stream) } finally { $stream.Dispose() }
} finally { $buf.Dispose() }
Get-FileHash -LiteralPath $dst -Algorithm SHA256
