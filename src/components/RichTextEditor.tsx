import React from 'react';
import { Bold, Italic, List, ListOrdered, Heading2, Undo2, Redo2 } from 'lucide-react';

interface RichTextEditorProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export default function RichTextEditor({ value, onChange, placeholder }: RichTextEditorProps) {
  const [isPreview, setIsPreview] = React.useState(false);

  const applyFormat = (format: string) => {
    const textarea = document.getElementById('rich-text-input') as HTMLTextAreaElement;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selectedText = value.substring(start, end);
    const beforeText = value.substring(0, start);
    const afterText = value.substring(end);

    let newValue = value;
    let cursorPos = start;

    switch (format) {
      case 'bold':
        newValue = `${beforeText}**${selectedText || 'texto'}**${afterText}`;
        cursorPos = start + 2;
        break;
      case 'italic':
        newValue = `${beforeText}*${selectedText || 'texto'}*${afterText}`;
        cursorPos = start + 1;
        break;
      case 'h2':
        newValue = `${beforeText}\n## ${selectedText || 'Título'}\n${afterText}`;
        cursorPos = start + 3;
        break;
      case 'ul':
        newValue = `${beforeText}\n- ${selectedText || 'item'}\n${afterText}`;
        cursorPos = start + 2;
        break;
      case 'ol':
        newValue = `${beforeText}\n1. ${selectedText || 'item'}\n${afterText}`;
        cursorPos = start + 3;
        break;
      default:
        break;
    }

    onChange(newValue);

    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(cursorPos, cursorPos);
    }, 0);
  };

  const renderPreview = (text: string) => {
    return text
      .split('\n')
      .map((line, i) => {
        if (line.startsWith('## ')) {
          return <h2 key={i} className="text-lg font-bold text-blue-900 mt-3 mb-2">{line.replace('## ', '')}</h2>;
        }
        if (line.startsWith('- ')) {
          return <li key={i} className="list-disc list-inside text-gray-800 ml-2">{line.replace('- ', '')}</li>;
        }
        if (line.match(/^\d+\./)) {
          return <li key={i} className="list-decimal list-inside text-gray-800 ml-2">{line.replace(/^\d+\. /, '')}</li>;
        }
        if (line.trim() === '') {
          return <br key={i} />;
        }
        return (
          <p key={i} className="text-gray-800 mb-2">
            {line.split(/(\*\*.*?\*\*|\*.*?\*)/).map((part, j) => {
              if (part.startsWith('**') && part.endsWith('**')) {
                return <strong key={j}>{part.replace(/\*\*/g, '')}</strong>;
              }
              if (part.startsWith('*') && part.endsWith('*')) {
                return <em key={j}>{part.replace(/\*/g, '')}</em>;
              }
              return part;
            })}
          </p>
        );
      });
  };

  return (
    <div className="w-full">
      {/* Toolbar */}
      <div className="flex flex-wrap gap-2 p-3 bg-blue-50 border border-blue-200 rounded-t-lg">
        <button
          type="button"
          onClick={() => applyFormat('bold')}
          className="p-2 hover:bg-blue-100 rounded transition-colors" 
          title="Negrito (Ctrl+B)"
        >
          <Bold size={18} className="text-blue-600" />
        </button>
        <button
          type="button"
          onClick={() => applyFormat('italic')}
          className="p-2 hover:bg-blue-100 rounded transition-colors"
          title="Itálico (Ctrl+I)"
        >
          <Italic size={18} className="text-blue-600" />
        </button>
        <div className="w-px bg-blue-200"></div>
        <button
          type="button"
          onClick={() => applyFormat('h2')}
          className="p-2 hover:bg-blue-100 rounded transition-colors"
          title="Título"
        >
          <Heading2 size={18} className="text-blue-600" />
        </button>
        <div className="w-px bg-blue-200"></div>
        <button
          type="button"
          onClick={() => applyFormat('ul')}
          className="p-2 hover:bg-blue-100 rounded transition-colors"
          title="Lista com pontos"
        >
          <List size={18} className="text-blue-600" />
        </button>
        <button
          type="button"
          onClick={() => applyFormat('ol')}
          className="p-2 hover:bg-blue-100 rounded transition-colors"
          title="Lista numerada"
        >
          <ListOrdered size={18} className="text-blue-600" />
        </button>

        <div className="ml-auto flex gap-2">
          <button
            type="button"
            onClick={() => setIsPreview(!isPreview)}
            className={`px-3 py-2 rounded text-sm font-medium transition-colors ${
              isPreview
                ? 'bg-blue-600 text-white'
                : 'bg-white text-blue-600 border border-blue-200 hover:bg-blue-50'
            }`}
          >
            {isPreview ? 'Editar' : 'Visualizar'}
          </button>
        </div>
      </div>

      {/* Editor/Preview */}
      {!isPreview ? (
        <textarea
          id="rich-text-input"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder || 'Digite aqui... Use **negrito**, *itálico*, ## título, - lista ou 1. numerada'}
          rows={8}
          className="w-full px-4 py-3.5 text-base border-2 border-blue-200 border-t-0 rounded-b-lg focus:outline-none focus:border-blue-500 bg-white text-blue-900 placeholder-blue-400 resize-none font-mono text-sm"
        />
      ) : (
        <div className="w-full px-4 py-3.5 text-base border-2 border-blue-200 border-t-0 rounded-b-lg bg-blue-50 text-blue-900 min-h-[220px] max-h-[400px] overflow-y-auto prose prose-sm max-w-none">
          {value.trim() ? (
            renderPreview(value)
          ) : (
            <p className="text-blue-400 italic">Nada para visualizar ainda...</p>
          )}
        </div>
      )}

      <p className="text-xs text-blue-600 mt-2">
        💡 Suporta: **negrito**, *itálico*, ## títulos, - listas, 1. numeradas
      </p>
    </div>
  );
}
