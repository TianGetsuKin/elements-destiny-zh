using System;
using System.IO;
using System.Linq;
using BepInEx;
using BepInEx.Configuration;
using BepInEx.Logging;
using BepInEx.Unity.IL2CPP;
using HarmonyLib;
using Il2CppInterop.Runtime;
using UnityEngine.AddressableAssets;
using UnityEngine.AddressableAssets.ResourceLocators;
using UnityEngine.Localization;
using UnityEngine.Localization.Metadata;
using UnityEngine.Localization.Settings;
using UnityEngine.Localization.Tables;
using UnityEngine.ResourceManagement.ResourceLocations;
using UnityEngine.ResourceManagement.ResourceProviders;
using Options = Il2CppSystem.Collections.Generic.List<string>;
using EDLocale = UnityEngine.Localization.Locale;
using Locations = Il2CppSystem.Collections.Generic.ICollection<UnityEngine.ResourceManagement.ResourceLocations.IResourceLocation>;

[BepInPlugin("local.ed.language", "Elements Destiny Local Language", "0.1.0")]
[BepInProcess("Elements Destiny.exe")]
public sealed class EDLanguages : BasePlugin
{
    const string Code = "zh-Hans";
    const string Label = "简体中文";
    const string Original = "efee23b31302080bad57fee47610036a.bundle";
    static ConfigEntry<bool> chinese;
    static ManualLogSource log;
    static string folder;
    static EDLocale locale;
    static bool installing, registered;
    static readonly Harmony patches = new Harmony("local.ed.language");

    public override void Load()
    {
        log = Log;
#if LAB
        AddComponent<EDProbe>();
#endif
        folder = Path.GetDirectoryName(typeof(EDLanguages).Assembly.Location);
        chinese = Config.Bind("Language", "Chinese", false, "Remember the Chinese option independently of the original game.");
        try
        {
            Patch(typeof(LocalizationSettings), "set_SelectedLocale", nameof(Select), true);
            Patch(typeof(GeneralLanguageEvaluator), "GetCurrentValue", nameof(Current), false);
            Patch(typeof(GeneralLanguageEvaluator), "OnDropdownValueChanged", nameof(Change), true);
            Patch(typeof(GeneralLanguageEvaluator), "GetDropdownValues", nameof(Choices), false);
            Log.LogInfo("Language menu ready");
        }
        catch(Exception e) { patches.UnpatchSelf(); Log.LogError(e); }
    }

    static void Patch(Type t, string name, string callback, bool before)
    {
        var hook = new HarmonyMethod(AccessTools.Method(typeof(EDLanguages), callback));
        patches.Patch(AccessTools.Method(t, name), before ? hook : null, before ? null : hook);
    }

    // Link the new bundle to the same shared key tables and script assets as the original.
    static void RegisterTables()
    {
        var tables = File.ReadAllLines(Path.Combine(folder, "tables.txt"));
        if (tables.Length != 31 || tables.Distinct().Count()!=31) throw new InvalidDataException("Invalid table list");
        string path = Path.Combine(folder,"ed-zh.bundle").Replace('\\','/');
        long size = new FileInfo(path).Length;
        var map = new ResourceLocationMap("ED.Local.zh-Hans", 32);
        IResourceLocation chineseFile = null;
        var type = Il2CppType.Of<StringTable>();
        var locators = Addressables.ResourceLocators.GetEnumerator();
        var sources = new System.Collections.Generic.List<IResourceLocator>();
        var iter=locators.Cast<Il2CppSystem.Collections.IEnumerator>();
        while (iter.MoveNext()) sources.Add(locators.Current);
        foreach(string table in tables)
        {
            IResourceLocation en = null;
            foreach(var src in sources)
            {
                if (src.Locate(table+"_en",type,out var matches) && matches.Cast<Locations>().Count>0)
                { en = matches[0]; break; }
            }
            if (en==null) throw new InvalidDataException("Missing base table: "+table);
            var deps = new IResourceLocation[en.Dependencies.Cast<Locations>().Count];
            bool replaced = false;
            for(int i=0; i<deps.Length; i++)
            {
                var dep = en.Dependencies[i];
                if (!dep.InternalId.EndsWith(Original,StringComparison.OrdinalIgnoreCase))
                { deps[i]=dep; continue; }
                if(chineseFile==null)
                {
                    var file = new ResourceLocationBase("ed-zh.bundle",path,dep.ProviderId,dep.ResourceType,Array.Empty<IResourceLocation>());
                    file.Data = new AssetBundleRequestOptions { BundleName="ed-zh.bundle", BundleSize=size };
                    chineseFile=file.Cast<IResourceLocation>();
                }
                deps[i]=chineseFile;
                replaced=true;
            }
            if(!replaced) throw new InvalidDataException("Unexpected dependencies: "+en.InternalId);
            string key=table+"_"+Code;
            var asset=new ResourceLocationBase(key,en.InternalId.Replace("_en.asset","_"+Code+".asset"),en.ProviderId,en.ResourceType,deps);
            map.Add(key,asset.Cast<IResourceLocation>());
        }
        Addressables.AddResourceLocator(map.Cast<IResourceLocator>(),null,null);
        registered=true;
        log.LogInfo("Registered 31 zh-Hans tables");
    }

    static bool Ready()
    {
        if(installing) return false;
        if(locale!=null) return true;
        installing=true;
        try {
            var provider=LocalizationSettings.AvailableLocales;
            var en=provider.GetLocale(new LocaleIdentifier("en"));
            if(en==null) return false;
            if(!registered) RegisterTables();
            var cn=EDLocale.CreateLocale(Code);
            cn.LocaleName=Label;
            cn.Metadata.AddMetadata(new FallbackLocale(en).Cast<IMetadata>());
            provider.AddLocale(cn);
            locale=provider.GetLocale(new LocaleIdentifier(Code));
            return locale!=null;
        } catch(Exception ex) {log.LogError(ex);return false;}
        finally {installing=false;}
    }
    static void Choices(Options __result)
    {
        if(__result.Count==2 && __result[0]=="Deutsch" && __result[1]=="English" && Ready())
            __result.Add(Label);
    }
    static void Current(ref int __result)
    {
        if(chinese.Value && __result==1 && Ready()) __result=2;
    }
    internal static void Change(ref int __0)
    {
        if(__0<0 || __0>2) return;
        chinese.Value=__0==2 && Ready();
        // The stock settings file remains readable even after uninstalling the plugin.
        if(__0==2) __0=1;
    }
    static void Select(ref EDLocale __0)
    {
        if(chinese.Value && __0!=null && __0.Identifier.Code=="en" && Ready()) __0=locale;
    }
}
