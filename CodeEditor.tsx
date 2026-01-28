import React, { useState, useRef, useEffect } from 'react';
import Icon from '../AppIcon';
import Button from '../ui/Button';
import { Editor, OnMount } from "@monaco-editor/react";
import type { editor } from 'monaco-editor';
import { CodeEditorProps, TestResult } from '@/interfaces/duel-interface';

const mockStarterCode: Record<CodeEditorProps['language'], string> = {
  javascript: ``,
  python: ``,
  java: ``,
  cpp: ``,
};

const EditorRender: React.FC<CodeEditorProps> = ({
  language,
  onCodeChange,
  onSubmit,
  onTest,
  onReset,
  isSubmitting,
  testResults,
}) => {
  const [code, setCode] = useState<string>('');
  const [fontSize, setFontSize] = useState<number>(14);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const editorRef = useRef<editor.IStandaloneCodeEditor | null>(null);

  const handleEditorDidMount: OnMount = (editor) => {
    editorRef.current = editor;
    editor.focus();
  };

  useEffect(() => {
    const starterCode = mockStarterCode[language] || mockStarterCode.javascript;
    setCode(starterCode);
    onCodeChange?.(starterCode);
  }, [language, onCodeChange]);

  const handleCodeChange = (value: string | undefined) => {
    const newCode = value || "";
    setCode(newCode);
    if (onCodeChange) {
      onCodeChange(newCode);
    }
  };
  
  const handleSubmit = () => {
    onSubmit?.(code);
  };

  const handleTest = () => {
    onTest?.(code);
  };

  const handleReset = () => {
    const starterCode = mockStarterCode[language] || mockStarterCode.javascript;
    setCode(starterCode);
    onCodeChange?.(starterCode);
    onReset?.();
  };

  // --- FUNCTIONS RESTORED ---

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };

  const adjustFontSize = (delta: number) => {
    const newSize = Math.max(10, Math.min(24, fontSize + delta));
    setFontSize(newSize);
  };

  const getLanguageIcon = (lang: CodeEditorProps['language']) => {
    switch (lang) {
      case 'javascript':
        return 'FileText';
      case 'python':
        return 'Code';
      case 'java':
        return 'Coffee';
      case 'cpp':
        return 'Zap';
      default:
        return 'Code';
    }
  };
  
  // --- END RESTORED FUNCTIONS ---

  return (
    <div className={`flex flex-col h-full bg-card ${isFullscreen ? 'fixed inset-0 z-50' : ''}`}>
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border bg-muted/30">
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2">
            <Icon name={getLanguageIcon(language)} size={16} className="text-accent" />
            <span className="text-sm font-medium text-text-primary capitalize">{language}</span>
          </div>
          <div className="w-px h-4 bg-border"></div>
          <div className="flex items-center space-x-1">
            <button
              onClick={() => adjustFontSize(-1)}
              className="p-1 rounded hover:bg-muted transition-colors duration-150 ease-out"
              title="Decrease font size"
            >
              <Icon name="Minus" size={14} className="text-text-secondary" />
            </button>
            <span className="text-xs text-text-secondary px-2">{fontSize}px</span>
            <button
              onClick={() => adjustFontSize(1)}
              className="p-1 rounded hover:bg-muted transition-colors duration-150 ease-out"
              title="Increase font size"
            >
              <Icon name="Plus" size={14} className="text-text-secondary" />
            </button>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={toggleFullscreen}
            className="p-2 rounded-md hover:bg-muted transition-colors duration-150 ease-out"
            title={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
          >
            <Icon name={isFullscreen ? 'Minimize2' : 'Maximize2'} size={16} className="text-text-secondary" />
          </button>
        </div>
      </div>
      {/* Code Editor */}
      {/* Code Editor */}
<div className="flex-1 min-h-0">
  <Editor
    theme="vs-dark"
    width="100%"
    language={language}
    value={code}
    options={{
      fontSize: fontSize,
      minimap: { enabled: false },
      wordWrap: 'on',
      scrollBeyondLastLine: false,
      automaticLayout: true,
    }}
    onMount={handleEditorDidMount}
    onChange={handleCodeChange}
  />
</div>

      {/* Action Bar */}
      <div className="shrink-0 flex items-center justify-between p-4 border-t border-border bg-muted/30">
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm" onClick={handleReset} iconName="RotateCcw" iconPosition="left">
            Reset
          </Button>
          <Button variant="secondary" size="sm" onClick={handleTest} iconName="Play" iconPosition="left" disabled={isSubmitting}>
            Test
          </Button>
        </div>
        <div className="flex items-center space-x-2">
          <div className="text-xs text-text-secondary">
            Lines: {code.split('\n').length} | Characters: {code.length}
          </div>
          <Button
            variant="default"
            size="sm"
            onClick={handleSubmit}
            iconName="Send"
            iconPosition="left"
            loading={isSubmitting}
            disabled={!code.trim() || isSubmitting}
          >
            Submit
          </Button>
        </div>
      </div>
      {/* Test Results Panel */}
      {testResults && (
        <div className="shrink-0 border-t border-border bg-card max-h-48 overflow-y-auto">
          <div className="p-4">
            <div className="flex items-center space-x-2 mb-3">
              <Icon name="TestTube" size={16} className="text-accent" />
              <span className="text-sm font-medium text-text-primary">Test Results</span>
            </div>
            <div className="space-y-2">
              {testResults.map((result, index) => (
                <div
                  key={index}
                  className={`p-3 rounded-lg border ${
                    result.passed ? 'bg-success/10 border-success/20 text-success' : 'bg-error/10 border-error/20 text-error'
                    }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium">Test Case {index + 1}</span>
                    <Icon name={result.passed ? 'CheckCircle' : 'XCircle'} size={16} />
                  </div>
                  {!result.passed && result.error && <p className="text-xs mt-1 opacity-80">{result.error}</p>}
                  {result.executionTime && (
                    <p className="text-xs mt-1 opacity-60">Execution time: {result.executionTime}ms</p>

                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EditorRender;