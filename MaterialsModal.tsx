import React, { useState, useRef } from 'react';
import { StudyMaterial } from '../types';

interface MaterialsModalProps {
  isOpen: boolean;
  onClose: () => void;
  materials: StudyMaterial[];
  onAddMaterial: (material: StudyMaterial) => void;
  onRemoveMaterial: (id: string) => void;
}

export const MaterialsModal: React.FC<MaterialsModalProps> = ({ 
  isOpen, 
  onClose, 
  materials, 
  onAddMaterial, 
  onRemoveMaterial 
}) => {
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState(''); // Stores text content
  const [attachedFile, setAttachedFile] = useState<{name: string, data: string, mimeType: string} | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Auto-fill title if empty
    if (!newTitle) {
      setNewTitle(file.name.split('.')[0]);
    }

    if (file.type === 'application/pdf') {
      // Handle PDF
      const reader = new FileReader();
      reader.onload = () => {
        const result = reader.result as string;
        // Extract base64 part
        const base64 = result.split(',')[1];
        setAttachedFile({
          name: file.name,
          data: base64,
          mimeType: 'application/pdf'
        });
        setNewContent('(Documento PDF adjunto)'); 
      };
      reader.readAsDataURL(file);
    } else {
      // Handle Text/Other
      const reader = new FileReader();
      reader.onload = () => {
        setNewContent(reader.result as string);
        setAttachedFile(null);
      };
      reader.readAsText(file);
    }
  };

  const handleAdd = () => {
    if (!newTitle.trim()) return;
    
    let newMat: StudyMaterial;

    if (attachedFile) {
        newMat = {
            id: Date.now().toString(),
            name: newTitle,
            content: '(PDF Data)',
            data: attachedFile.data,
            mimeType: attachedFile.mimeType,
            type: 'pdf'
        };
    } else {
        if (!newContent.trim()) return;
        newMat = {
            id: Date.now().toString(),
            name: newTitle,
            content: newContent,
            mimeType: 'text/plain',
            type: 'text'
        };
    }
    
    onAddMaterial(newMat);
    setNewTitle('');
    setNewContent('');
    setAttachedFile(null);
    if(fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[100] p-4 backdrop-blur-sm">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden">
        <div className="bg-school-dark p-4 flex justify-between items-center">
          <h2 className="text-white font-semibold text-lg">Materiales de Estudio</h2>
          <button onClick={onClose} className="text-gray-300 hover:text-white">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="p-6 overflow-y-auto flex-1">
          <div className="mb-6 bg-blue-50 p-4 rounded-lg border border-blue-100">
             <p className="text-sm text-blue-800 mb-1 font-semibold">Gestor de Conocimiento</p>
             <p className="text-sm text-blue-700">
               Sube tus libros (PDF) o pega tus apuntes aquí. La IA leerá estos documentos para responder a tus alumnos.
             </p>
          </div>

          <div className="space-y-4 border-b border-gray-200 pb-6 mb-6">
            <h3 className="font-medium text-gray-700">Añadir nuevo material</h3>
            
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">Título</label>
              <input 
                type="text" 
                placeholder="Ej. Matemáticas - Cap. 1"
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-school-red outline-none"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
              />
            </div>

            <div>
               <label className="block text-xs font-medium text-gray-500 mb-1">Contenido (Archivo o Texto)</label>
               <div className="flex gap-2 mb-2">
                  <input 
                    type="file"
                    ref={fileInputRef}
                    accept=".pdf,.txt,.md,.json"
                    onChange={handleFileChange}
                    className="block w-full text-sm text-gray-500
                      file:mr-4 file:py-2 file:px-4
                      file:rounded-full file:border-0
                      file:text-sm file:font-semibold
                      file:bg-red-50 file:text-school-red
                      hover:file:bg-red-100
                    "
                  />
               </div>
               <textarea 
                placeholder="O pega aquí el contenido del texto..."
                className="w-full p-2 border border-gray-300 rounded-md h-24 resize-none focus:ring-2 focus:ring-school-red outline-none text-sm"
                value={newContent}
                onChange={(e) => {
                    setNewContent(e.target.value);
                    setAttachedFile(null); // Clear file if user types manually
                }}
                disabled={!!attachedFile} 
              />
              {attachedFile && (
                  <p className="text-xs text-green-600 mt-1 flex items-center gap-1">
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                        <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z" clipRule="evenodd" />
                      </svg>
                      Archivo cargado: {attachedFile.name}
                  </p>
              )}
            </div>

            <button 
              onClick={handleAdd}
              disabled={!newTitle.trim() || (!newContent.trim() && !attachedFile)}
              className="bg-school-red text-white px-4 py-2 rounded-md hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed w-full sm:w-auto transition-colors shadow-sm font-medium"
            >
              + Añadir Material
            </button>
          </div>

          <div>
            <h3 className="font-medium text-gray-700 mb-3">Materiales activos ({materials.length})</h3>
            {materials.length === 0 ? (
              <div className="text-center py-8 text-gray-400 border-2 border-dashed rounded-lg bg-gray-50">
                No hay materiales cargados.
              </div>
            ) : (
              <ul className="space-y-2">
                {materials.map(mat => (
                  <li key={mat.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200 hover:border-gray-300 transition-colors">
                    <div className="flex items-center gap-3 overflow-hidden">
                        <div className={`p-2 rounded border ${mat.type === 'pdf' ? 'bg-red-50 border-red-100 text-red-600' : 'bg-white border-gray-100 text-gray-500'}`}>
                            {mat.type === 'pdf' ? (
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
                                </svg>
                            ) : (
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
                                </svg>
                            )}
                        </div>
                        <div className="flex flex-col min-w-0">
                            <span className="font-medium text-gray-800 truncate text-sm">{mat.name}</span>
                            <span className="text-xs text-gray-400">{mat.type.toUpperCase()} • {mat.type === 'pdf' ? 'Documento' : 'Texto'}</span>
                        </div>
                    </div>
                    <button 
                      onClick={() => onRemoveMaterial(mat.id)}
                      className="text-gray-400 hover:text-red-500 p-2 hover:bg-red-50 rounded-full transition-colors"
                      title="Eliminar"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
                      </svg>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
        <div className="p-4 bg-gray-50 border-t border-gray-200 flex justify-end">
             <button onClick={onClose} className="px-6 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-md transition-colors font-medium text-sm">
                 Hecho
             </button>
        </div>
      </div>
    </div>
  );
};
