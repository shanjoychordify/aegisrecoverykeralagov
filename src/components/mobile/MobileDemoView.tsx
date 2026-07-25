import React, { useState } from 'react';
import { Smartphone, Download, Copy, Check, ShieldAlert, Phone, Sparkles, Wind, Code, ExternalLink, RefreshCw } from 'lucide-react';
import { CLINICIAN_FALLBACK_SCRIPTS } from '../../guardrails/fallbackScripts';
import { CLINICIAN_HOTLINES } from '../../data/hotlines';

export const MobileDemoView: React.FC = () => {
  const [deviceType, setDeviceType] = useState<'iphone' | 'android'>('iphone');
  const [activeMobileTab, setActiveMobileTab] = useState<'panic' | 'grounding' | 'hotlines'>('panic');
  const [selectedScriptKey, setSelectedScriptKey] = useState<string>('craving');
  const [copiedCodeType, setCopiedCodeType] = useState<'flutter' | 'reactnative' | null>(null);
  const [selectedFramework, setSelectedFramework] = useState<'flutter' | 'reactnative'>('flutter');

  const currentScript = CLINICIAN_FALLBACK_SCRIPTS[selectedScriptKey];

  const flutterCodeSnippet = `// AegisRecovery Flutter Cross-Platform Mobile Entrypoint (Dart Null-Safety)
import 'package:flutter/material.dart';
import 'package:url_launcher/url_launcher.dart';

void main() => runApp(const AegisRecoveryApp());

class AegisRecoveryApp extends StatelessWidget {
  const AegisRecoveryApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'AegisRecovery',
      theme: ThemeData.dark().copyWith(
        scaffoldBackgroundColor: const Color(0xFF0F172A),
        primaryColor: const Color(0xFFDC2626),
      ),
      home: const PanicTapScreen(),
    );
  }
}

class PanicTapScreen extends StatefulWidget {
  const PanicTapScreen({super.key});

  @override
  State<PanicTapScreen> createState() => _PanicTapScreenState();
}

class _PanicTapScreenState extends State<PanicTapScreen> {
  String _activeScript = 'Surge Wave Craving Grounding (DBT Urge Surfing)';

  Future<void> _makeCall(String number) async {
    final Uri url = Uri.parse('tel:$number');
    if (await canLaunchUrl(url)) {
      await launchUrl(url);
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Aegis Panic Tap (HIPAA Offline)'),
        backgroundColor: const Color(0xFF1E293B),
      ),
      body: Padding(
        padding: const EdgeInsets.all(16.0),
        child: Column(
          children: [
            ElevatedButton.icon(
              onPressed: () => _makeCall('988'),
              icon: const Icon(Icons.phone_in_talk, color: Colors.white),
              label: const Text('DIAL 988 LIFELINE (24/7)'),
              style: ElevatedButton.styleFrom(
                backgroundColor: const Color(0xFFDC2626),
                minimumSize: const Size.fromHeight(50),
              ),
            ),
            const SizedBox(height: 20),
            Text(_activeScript, style: const TextStyle(fontSize: 16, color: Colors.white)),
          ],
        ),
      ),
    );
  }
}`;

  const reactNativeCodeSnippet = `// AegisRecovery React Native / Expo Mobile Entrypoint (TypeScript Strict)
import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Linking, SafeAreaView } from 'react-native';

export default function App() {
  const [scriptTitle, setScriptTitle] = useState('Surge Wave Craving Grounding');

  const dialHotline = (number: string) => {
    Linking.openURL(\`tel:\${number}\`);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>AegisRecovery Mobile</Text>
        <Text style={styles.subText}>Zero-Typing Crisis Action Center</Text>
      </View>

      <TouchableOpacity style={styles.emergencyBtn} onPress={() => dialHotline('988')}>
        <Text style={styles.btnText}>🚨 DIAL 988 LIFELINE</Text>
      </TouchableOpacity>

      <View style={styles.scriptBox}>
        <Text style={styles.scriptTitle}>{scriptTitle}</Text>
        <Text style={styles.scriptBody}>
          1. Acknowledge craving as a wave that peaks and subsides.
          2. Plant feet flat on floor.
          3. Take 4s deep belly breath.
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0F172A', padding: 16 },
  header: { marginBottom: 20 },
  headerText: { fontSize: 24, fontWeight: 'bold', color: '#FFF' },
  subText: { fontSize: 12, color: '#94A3B8' },
  emergencyBtn: { backgroundColor: '#DC2626', padding: 16, borderRadius: 12, alignItems: 'center' },
  btnText: { color: '#FFF', fontWeight: 'extrabold', fontSize: 16 },
  scriptBox: { marginTop: 24, padding: 16, backgroundColor: '#1E293B', borderRadius: 12 },
  scriptTitle: { color: '#38BDF8', fontWeight: 'bold', marginBottom: 8 },
  scriptBody: { color: '#E2E8F0', lineHeight: 20 },
});`;

  const handleCopyCode = (type: 'flutter' | 'reactnative') => {
    const text = type === 'flutter' ? flutterCodeSnippet : reactNativeCodeSnippet;
    navigator.clipboard.writeText(text);
    setCopiedCodeType(type);
    setTimeout(() => setCopiedCodeType(null), 3000);
  };

  return (
    <div id="mobile-demo-view-container" className="space-y-10 max-w-7xl mx-auto pb-12">
      {/* Header Banner */}
      <div id="mobile-demo-hero" className="bg-slate-900 text-white p-6 sm:p-8 rounded-3xl border border-slate-800 shadow-xl space-y-3">
        <div id="mobile-hero-badge-row" className="flex items-center gap-2">
          <span id="mobile-pwa-pill" className="px-3 py-1 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 rounded-full text-xs font-bold flex items-center gap-1.5">
            <Smartphone className="w-3.5 h-3.5 text-emerald-400" />
            Cross-Platform Mobile Simulator &amp; Exporter
          </span>
          <span id="mobile-native-pill" className="px-3 py-1 bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 rounded-full text-xs font-semibold">
            Flutter (Dart) &amp; React Native Ready
          </span>
        </div>

        <h1 id="mobile-hero-title" className="text-2xl sm:text-3xl font-extrabold tracking-tight">
          Mobile App Demo &amp; Native Source Generator
        </h1>
        <p id="mobile-hero-desc" className="text-slate-300 text-sm max-w-2xl leading-relaxed">
          Test the zero-typing crisis flow inside an interactive mobile viewport simulator, install as a standalone PWA, or copy ready-to-compile Flutter / React Native mobile codebase templates.
        </p>
      </div>

      {/* Main Grid: Interactive Mobile Frame + Code Exporter */}
      <div id="mobile-simulator-grid" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Interactive Mobile Phone Frame Simulator (5 cols) */}
        <div id="mobile-frame-container" className="lg:col-span-5 flex flex-col items-center">
          {/* Controls to Switch Phone Frame */}
          <div id="frame-controls-bar" className="flex items-center gap-2 mb-4 bg-white p-1.5 rounded-2xl border border-slate-200 shadow-sm">
            <button
              id="switch-frame-iphone"
              onClick={() => setDeviceType('iphone')}
              className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all ${
                deviceType === 'iphone' ? 'bg-slate-900 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
               iPhone 15 Pro
            </button>
            <button
              id="switch-frame-android"
              onClick={() => setDeviceType('android')}
              className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all ${
                deviceType === 'android' ? 'bg-slate-900 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              🤖 Pixel 8 Android
            </button>
          </div>

          {/* Phone Hardware Mockup Container */}
          <div
            id="simulated-phone-casing"
            className={`w-[360px] h-[720px] bg-slate-950 rounded-[48px] p-4 shadow-2xl border-4 relative overflow-hidden flex flex-col justify-between ${
              deviceType === 'iphone' ? 'border-slate-800 ring-4 ring-slate-900/40' : 'border-slate-700 ring-4 ring-slate-800/40'
            }`}
          >
            {/* Notch / Dynamic Island */}
            <div id="phone-camera-notch" className="absolute top-3 left-1/2 -translate-x-1/2 z-30 flex items-center justify-center">
              {deviceType === 'iphone' ? (
                <div id="dynamic-island" className="w-24 h-5 bg-black rounded-full border border-slate-800/80" />
              ) : (
                <div id="punch-hole-camera" className="w-4 h-4 bg-black rounded-full border border-slate-800" />
              )}
            </div>

            {/* Inner Mobile Screen Content Area */}
            <div id="phone-screen-viewport" className="w-full h-full bg-slate-900 text-white rounded-[36px] overflow-y-auto pt-8 px-3.5 pb-4 flex flex-col justify-between scrollbar-none text-xs">
              
              {/* Mobile App Header Bar */}
              <div id="mobile-app-bar" className="space-y-2 pb-2 border-b border-slate-800">
                <div id="mobile-app-bar-top" className="flex items-center justify-between">
                  <span id="mobile-app-name" className="font-extrabold text-sm text-red-400 flex items-center gap-1">
                    <ShieldAlert className="w-4 h-4 text-red-500" /> Aegis Panic Tap
                  </span>
                  <span id="mobile-offline-indicator" className="text-[9px] font-bold px-2 py-0.5 bg-emerald-500/20 text-emerald-400 rounded-full">
                    OFFLINE 24/7
                  </span>
                </div>

                {/* Mobile Bottom Navigation Bar */}
                <div id="mobile-sub-nav" className="flex bg-slate-800 rounded-xl p-1 gap-1">
                  <button
                    id="m-nav-panic"
                    onClick={() => setActiveMobileTab('panic')}
                    className={`flex-1 py-1 rounded-lg text-[10px] font-bold text-center ${
                      activeMobileTab === 'panic' ? 'bg-red-600 text-white' : 'text-slate-400'
                    }`}
                  >
                    Crisis Tap
                  </button>
                  <button
                    id="m-nav-grounding"
                    onClick={() => setActiveMobileTab('grounding')}
                    className={`flex-1 py-1 rounded-lg text-[10px] font-bold text-center ${
                      activeMobileTab === 'grounding' ? 'bg-indigo-600 text-white' : 'text-slate-400'
                    }`}
                  >
                    Grounding
                  </button>
                  <button
                    id="m-nav-hotlines"
                    onClick={() => setActiveMobileTab('hotlines')}
                    className={`flex-1 py-1 rounded-lg text-[10px] font-bold text-center ${
                      activeMobileTab === 'hotlines' ? 'bg-teal-600 text-white' : 'text-slate-400'
                    }`}
                  >
                    Hotlines
                  </button>
                </div>
              </div>

              {/* Screen Body Views */}
              <div id="mobile-screen-body" className="my-3 space-y-3 flex-1">
                {activeMobileTab === 'panic' && (
                  <div id="m-view-panic" className="space-y-3">
                    <a
                      id="m-dial-988-btn"
                      href="tel:988"
                      className="w-full py-3 bg-red-600 hover:bg-red-500 text-white font-extrabold text-xs rounded-xl shadow-lg flex items-center justify-center gap-2 transition-all text-center block"
                    >
                      <Phone className="w-4 h-4" /> DIAL 988 LIFELINE
                    </a>

                    <div id="m-scenario-taps" className="space-y-1.5">
                      <p id="m-scenario-prompt" className="text-[10px] font-bold text-slate-400 uppercase">Tap Crisis Scenario:</p>
                      
                      <button
                        id="m-tap-craving"
                        onClick={() => { setSelectedScriptKey('craving'); setActiveMobileTab('grounding'); }}
                        className="w-full p-2.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-xl text-left flex items-center justify-between"
                      >
                        <span id="m-tap-craving-text" className="font-bold text-amber-300 flex items-center gap-1.5">
                          <AlertCircleIcon className="w-3.5 h-3.5 text-amber-400" /> Severe Craving Wave
                        </span>
                        <span className="text-[9px] text-slate-400">&rarr;</span>
                      </button>

                      <button
                        id="m-tap-panic"
                        onClick={() => { setSelectedScriptKey('panic'); setActiveMobileTab('grounding'); }}
                        className="w-full p-2.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-xl text-left flex items-center justify-between"
                      >
                        <span id="m-tap-panic-text" className="font-bold text-indigo-300 flex items-center gap-1.5">
                          <Sparkles className="w-3.5 h-3.5 text-indigo-400" /> Panic &amp; Sensory Ground
                        </span>
                        <span className="text-[9px] text-slate-400">&rarr;</span>
                      </button>

                      <button
                        id="m-tap-environment"
                        onClick={() => { setSelectedScriptKey('environment'); setActiveMobileTab('grounding'); }}
                        className="w-full p-2.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-xl text-left flex items-center justify-between"
                      >
                        <span id="m-tap-env-text" className="font-bold text-emerald-300 flex items-center gap-1.5">
                          <Wind className="w-3.5 h-3.5 text-emerald-400" /> Unsafe Environment Exit
                        </span>
                        <span className="text-[9px] text-slate-400">&rarr;</span>
                      </button>
                    </div>
                  </div>
                )}

                {activeMobileTab === 'grounding' && (
                  <div id="m-view-grounding" className="space-y-3">
                    <div id="m-script-card" className="p-3 bg-slate-800 border border-slate-700 rounded-xl space-y-2">
                      <span id="m-script-badge" className="text-[9px] font-bold text-emerald-400 uppercase">Clinician Grounding Script</span>
                      <h3 id="m-script-title" className="font-extrabold text-xs text-white">{currentScript.title}</h3>
                      <div id="m-script-steps" className="space-y-1 pt-1">
                        {currentScript.steps.slice(0, 4).map((s, idx) => (
                          <p id={`m-step-${idx}`} key={idx} className="text-[10px] text-slate-300 leading-tight bg-slate-900/60 p-1.5 rounded">
                            {s}
                          </p>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {activeMobileTab === 'hotlines' && (
                  <div id="m-view-hotlines" className="space-y-2">
                    {CLINICIAN_HOTLINES.slice(0, 3).map((h) => (
                      <div id={`m-hotline-${h.id}`} key={h.id} className="p-2.5 bg-slate-800 border border-slate-700 rounded-xl flex items-center justify-between">
                        <div>
                          <h4 id={`m-hotline-title-${h.id}`} className="font-bold text-[11px] text-white">{h.name}</h4>
                          <p id={`m-hotline-phone-${h.id}`} className="text-[10px] text-emerald-400 font-mono">{h.phone}</p>
                        </div>
                        <a id={`m-hotline-call-${h.id}`} href={`tel:${h.phone}`} className="px-2.5 py-1 bg-emerald-600 text-white font-bold text-[10px] rounded-lg">
                          Call
                        </a>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Mobile Home Gesture Indicator Bar */}
              <div id="mobile-home-indicator-bar" className="w-28 h-1 bg-slate-600 rounded-full mx-auto mt-2" />
            </div>
          </div>
        </div>

        {/* Right Column: Code Generator & Source Exporter (7 cols) */}
        <div id="mobile-code-exporter-container" className="lg:col-span-7 space-y-6">
          <div id="code-exporter-card" className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
            <div id="code-exporter-header" className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-200">
              <div>
                <h2 id="code-exporter-title" className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <Code className="w-5 h-5 text-indigo-600" />
                  Native Mobile Code Generator (Flutter / React Native)
                </h2>
                <p id="code-exporter-subtitle" className="text-xs text-slate-500">Export clean, production-ready codebase templates for Android &amp; iOS builds.</p>
              </div>

              {/* Framework Switcher Tabs */}
              <div id="framework-switcher-tabs" className="flex bg-slate-100 p-1 rounded-xl">
                <button
                  id="tab-select-flutter"
                  onClick={() => setSelectedFramework('flutter')}
                  className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                    selectedFramework === 'flutter' ? 'bg-slate-900 text-white shadow-sm' : 'text-slate-600'
                  }`}
                >
                  Flutter (Dart)
                </button>
                <button
                  id="tab-select-reactnative"
                  onClick={() => setSelectedFramework('reactnative')}
                  className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                    selectedFramework === 'reactnative' ? 'bg-slate-900 text-white shadow-sm' : 'text-slate-600'
                  }`}
                >
                  React Native (TS)
                </button>
              </div>
            </div>

            {/* Code Snippet Box */}
            <div id="code-snippet-box" className="relative">
              <button
                id="copy-mobile-code-btn"
                onClick={() => handleCopyCode(selectedFramework)}
                className="absolute top-3 right-3 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs rounded-lg flex items-center gap-1.5 border border-slate-700 transition-all z-10"
              >
                {copiedCodeType === selectedFramework ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                {copiedCodeType === selectedFramework ? 'Code Copied!' : 'Copy Mobile Code'}
              </button>

              <pre id="code-preview-block" className="p-4 bg-slate-950 text-slate-200 rounded-2xl text-xs font-mono overflow-x-auto max-h-[420px] leading-relaxed scrollbar-thin">
                <code>{selectedFramework === 'flutter' ? flutterCodeSnippet : reactNativeCodeSnippet}</code>
              </pre>
            </div>
          </div>

          {/* Standalone PWA Installation Instructions */}
          <div id="pwa-install-guide-card" className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-3">
            <h3 id="pwa-guide-title" className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Download className="w-4 h-4 text-emerald-600" />
              Instant Progressive Web App (PWA) Installation Guide
            </h3>
            <div id="pwa-guide-steps" className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-700">
              <div id="pwa-ios-instructions" className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
                <span id="pwa-ios-heading" className="font-bold text-slate-900 block"> iOS Safari Installation:</span>
                <p id="pwa-ios-body">1. Tap Safari Share Button<br />2. Select &quot;Add to Home Screen&quot;<br />3. Launches as standalone offline app.</p>
              </div>
              <div id="pwa-android-instructions" className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
                <span id="pwa-android-heading" className="font-bold text-slate-900 block">🤖 Android Chrome Installation:</span>
                <p id="pwa-android-body">1. Tap Chrome 3-dots Menu<br />2. Select &quot;Install App&quot;<br />3. Creates native app launcher icon.</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

function AlertCircleIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="10" strokeWidth="2" />
      <line x1="12" y1="8" x2="12" y2="12" strokeWidth="2" />
      <line x1="12" y1="16" x2="12.01" y2="16" strokeWidth="2" />
    </svg>
  );
}
