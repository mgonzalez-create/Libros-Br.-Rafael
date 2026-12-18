import React, { useEffect, useState } from 'react';
import { Folder, FolderOpen, FolderPlus, ArrowRight, Trash2, BookOpen } from 'lucide-react';
import {
  BUILT_IN_FOLDERS,
  LibraryFolder,
  loadCustomFolders,
  saveCustomFolders,
} from './data/libraryFolders';
import { PDF_META, STANDARD_PDF_META } from './data/book/pdfMeta';
import { EPISTOLARUM_PDF_META } from './data/epistolarum/pdfMeta';
import { AssimilWorkspace } from './components/AssimilWorkspace';
import { EpistolarumWorkspace } from './components/epistolarum/EpistolarumWorkspace';
import { PdfDownloadButton } from './components/PdfDownloadButton';

export default function App() {
  const [customFolders, setCustomFolders] = useState<LibraryFolder[]>([]);
  const [activeFolderId, setActiveFolderId] = useState<string>('shelf');
  const [showNewFolderForm, setShowNewFolderForm] = useState(false);
  const [newName, setNewName] = useState('');
  const [newAuthor, setNewAuthor] = useState('');
  const [newLanguage, setNewLanguage] = useState('Latin');
  const [newNotes, setNewNotes] = useState('');

  useEffect(() => {
    setCustomFolders(loadCustomFolders());
  }, []);

  const allFolders: LibraryFolder[] = [...BUILT_IN_FOLDERS, ...customFolders];
  const activeFolder = allFolders.find((f) => f.id === activeFolderId) ?? null;

  const openFolder = (id: string) => {
    setActiveFolderId(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCreateFolder = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newName.trim();
    if (!trimmed) return;
    const folder: LibraryFolder = {
      id: `custom-${Date.now()}`,
      name: trimmed,
      subtitle: newNotes.trim() || 'Book folder ready for future volumes & PDFs',
      author: newAuthor.trim() || 'Author pending',
      language: newLanguage.trim() || 'Latin',
      editionNote:
        newNotes.trim() ||
        'Empty book folder created in your library. Future books and formatted PDF editions can be filed here without affecting existing folders.',
      statsLine: 'Custom folder · 0 PDFs attached',
      createdAt: new Date().toISOString(),
    };
    const updated = [...customFolders, folder];
    setCustomFolders(updated);
    saveCustomFolders(updated);
    setNewName('');
    setNewAuthor('');
    setNewLanguage('Latin');
    setNewNotes('');
    setShowNewFolderForm(false);
    setActiveFolderId(folder.id);
  };

  const handleDeleteCustomFolder = (id: string) => {
    const updated = customFolders.filter((f) => f.id !== id);
    setCustomFolders(updated);
    saveCustomFolders(updated);
    if (activeFolderId === id) {
      setActiveFolderId('shelf');
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FBF9F5] text-[#1C1917]">
      {/* Unified Archival Header & Folder Switcher */}
      <header className="border-b border-[#D6D0C6] bg-[#FBF9F5]/95 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-16 flex items-center justify-between gap-4">
            {/* Wordmark */}
            <button
              type="button"
              onClick={() => openFolder('shelf')}
              className="text-left flex items-baseline gap-2.5 shrink-0"
            >
              <span className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#1C1917]">
                BIBLIOTHECA
              </span>
              <span className="hidden sm:inline font-index text-[11px] uppercase tracking-[0.14em] text-[#78350F]">
                Book Folders
              </span>
            </button>

            {/* Desktop Folder Navigation */}
            <nav className="hidden md:flex items-center gap-1 overflow-x-auto">
              <button
                type="button"
                onClick={() => openFolder('shelf')}
                className={`px-3 py-2 text-sm border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                  activeFolderId === 'shelf'
                    ? 'border-[#1E3A8A] text-[#1E3A8A] font-semibold'
                    : 'border-transparent text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                All Folders ({allFolders.length})
              </button>
              {allFolders.map((folder) => {
                const isActive = activeFolderId === folder.id;
                return (
                  <button
                    key={folder.id}
                    type="button"
                    onClick={() => openFolder(folder.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-2 text-sm border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'border-[#1E3A8A] text-[#1E3A8A] font-semibold'
                        : 'border-transparent text-[#57534E] hover:text-[#1C1917]'
                    }`}
                  >
                    {isActive ? (
                      <FolderOpen className="w-3.5 h-3.5" />
                    ) : (
                      <Folder className="w-3.5 h-3.5" />
                    )}
                    <span>{folder.name}</span>
                  </button>
                );
              })}
            </nav>

            {/* Add Folder CTA */}
            <button
              type="button"
              onClick={() => {
                setActiveFolderId('shelf');
                setShowNewFolderForm(true);
              }}
              className="inline-flex items-center gap-1.5 border border-[#D6D0C6] bg-[#FBF9F5] px-3 py-1.5 text-xs font-semibold text-[#1C1917] hover:border-[#1E3A8A] hover:text-[#1E3A8A] transition-colors whitespace-nowrap shrink-0"
            >
              <FolderPlus className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Add Folder</span>
              <span className="sm:hidden">New</span>
            </button>
          </div>

          {/* Mobile Folder Switcher */}
          <div className="md:hidden flex items-center gap-1 overflow-x-auto border-t border-[#D6D0C6]/70 py-1.5">
            <button
              type="button"
              onClick={() => openFolder('shelf')}
              className={`px-3 py-1.5 text-xs whitespace-nowrap shrink-0 border ${
                activeFolderId === 'shelf'
                  ? 'border-[#1E3A8A] bg-[#1E3A8A] text-[#FBF9F5] font-semibold'
                  : 'border-transparent text-[#57534E]'
              }`}
            >
              Folders ({allFolders.length})
            </button>
            {allFolders.map((folder) => {
              const isActive = activeFolderId === folder.id;
              return (
                <button
                  key={folder.id}
                  type="button"
                  onClick={() => openFolder(folder.id)}
                  className={`px-3 py-1.5 text-xs whitespace-nowrap shrink-0 border ${
                    isActive
                      ? 'border-[#1E3A8A] bg-[#1E3A8A] text-[#FBF9F5] font-semibold'
                      : 'border-transparent text-[#57534E]'
                  }`}
                >
                  {folder.name}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        {activeFolderId === 'shelf' && (
          <div className="space-y-10">
            <section className="border-b border-[#D6D0C6] pb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
              <div className="space-y-3 max-w-2xl">
                <div className="font-index text-xs uppercase tracking-[0.16em] text-[#78350F] font-medium">
                  Archival Library · Separated Book Folders
                </div>
                <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#1C1917] leading-tight tracking-tight">
                  Book Collections
                </h1>
                <p className="text-base sm:text-lg text-[#44403C] leading-relaxed">
                  Each book lives in its own isolated folder so future editions can be added without
                  disturbing existing projects, readers, or downloadable PDFs.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowNewFolderForm((v) => !v)}
                className="inline-flex items-center gap-2 border border-[#1C1917] bg-[#FBF9F5] px-4 py-2.5 text-sm font-semibold text-[#1C1917] hover:bg-[#EBE6DF] transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
              >
                <FolderPlus className="w-4 h-4" />
                <span>New Book Folder</span>
              </button>
            </section>

            {showNewFolderForm && (
              <form
                onSubmit={handleCreateFolder}
                className="border border-[#1E3A8A] bg-[#EBE6DF]/40 p-6 space-y-4"
              >
                <div className="font-index text-xs uppercase tracking-[0.14em] text-[#1E3A8A] font-semibold">
                  Create Additional Book Folder
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-1">
                    <label className="block font-index text-[11px] uppercase tracking-wider text-[#57534E]">
                      Folder / Book Title *
                    </label>
                    <input
                      type="text"
                      required
                      value={newName}
                      onChange={(e) => setNewName(e.target.value)}
                      placeholder="e.g. Scivias or De Rerum Natura"
                      className="w-full px-3 py-2 text-sm bg-[#FBF9F5] border border-[#D6D0C6] focus:outline-none focus:border-[#1E3A8A]"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="block font-index text-[11px] uppercase tracking-wider text-[#57534E]">
                      Author / Source
                    </label>
                    <input
                      type="text"
                      value={newAuthor}
                      onChange={(e) => setNewAuthor(e.target.value)}
                      placeholder="e.g. Sancta Hildegardis"
                      className="w-full px-3 py-2 text-sm bg-[#FBF9F5] border border-[#D6D0C6] focus:outline-none focus:border-[#1E3A8A]"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="block font-index text-[11px] uppercase tracking-wider text-[#57534E]">
                      Language
                    </label>
                    <input
                      type="text"
                      value={newLanguage}
                      onChange={(e) => setNewLanguage(e.target.value)}
                      placeholder="e.g. Latin"
                      className="w-full px-3 py-2 text-sm bg-[#FBF9F5] border border-[#D6D0C6] focus:outline-none focus:border-[#1E3A8A]"
                    />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="block font-index text-[11px] uppercase tracking-wider text-[#57534E]">
                    Description / Formatting Notes
                  </label>
                  <input
                    type="text"
                    value={newNotes}
                    onChange={(e) => setNewNotes(e.target.value)}
                    placeholder="Optional notes on original language or preferred layout"
                    className="w-full px-3 py-2 text-sm bg-[#FBF9F5] border border-[#D6D0C6] focus:outline-none focus:border-[#1E3A8A]"
                  />
                </div>
                <div className="flex items-center gap-3 pt-1">
                  <button
                    type="submit"
                    className="bg-[#1E3A8A] text-[#FBF9F5] px-4 py-2 text-sm font-semibold hover:bg-[#172D6B] transition-colors"
                  >
                    Create Folder
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowNewFolderForm(false)}
                    className="text-sm text-[#57534E] hover:text-[#1C1917] px-2 py-2"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

            {/* Folder Cards Grid */}
            <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {allFolders.map((folder, idx) => (
                <div
                  key={folder.id}
                  className="border border-[#D6D0C6] bg-[#FBF9F5] p-7 sm:p-8 flex flex-col justify-between gap-6 hover:border-[#1C1917] transition-colors"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-4 border-b border-[#D6D0C6] pb-3">
                      <div className="inline-flex items-center gap-2 font-index text-[11px] uppercase tracking-[0.14em] text-[#78350F] font-semibold">
                        <Folder className="w-4 h-4" />
                        <span>Folder {String(idx + 1).padStart(2, '0')} · {folder.language}</span>
                      </div>
                      <span className="font-index text-[11px] text-[#78716C]">
                        {folder.author}
                      </span>
                    </div>

                    <div className="space-y-2">
                      <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1C1917] tracking-tight">
                        {folder.name}
                      </h2>
                      <div className="text-sm italic text-[#57534E]">{folder.subtitle}</div>
                    </div>

                    <p className="text-[15px] leading-relaxed text-[#44403C]">
                      {folder.editionNote}
                    </p>

                    <div className="font-index text-xs text-[#57534E] pt-1">
                      {folder.statsLine}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#D6D0C6]/80 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => openFolder(folder.id)}
                      className="inline-flex items-center gap-2 bg-[#1E3A8A] text-[#FBF9F5] px-4 py-2.5 text-sm font-semibold hover:bg-[#172D6B] transition-colors whitespace-nowrap shrink-0"
                    >
                      <BookOpen className="w-4 h-4" />
                      <span>Open Folder</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>

                    {folder.primaryPdf && (
                      <PdfDownloadButton
                        url={folder.primaryPdf.url}
                        filename={folder.primaryPdf.filename}
                        label={folder.primaryPdf.label}
                        variant="secondary"
                        icon="download"
                        className="px-3.5 py-2.5 text-xs"
                      />
                    )}
                    {folder.secondaryPdf && (
                      <PdfDownloadButton
                        url={folder.secondaryPdf.url}
                        filename={folder.secondaryPdf.filename}
                        label={folder.secondaryPdf.label}
                        variant="subtle"
                        icon="file"
                        className="px-3.5 py-2.5 text-xs"
                      />
                    )}

                    {!folder.builtIn && (
                      <button
                        type="button"
                        onClick={() => handleDeleteCustomFolder(folder.id)}
                        className="ml-auto inline-flex items-center gap-1 text-xs text-[#78716C] hover:text-[#991B1B]"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Remove</span>
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </section>
          </div>
        )}

        {activeFolderId === 'assimil-latin' && <AssimilWorkspace />}

        {activeFolderId === 'epistolarum-liber' && <EpistolarumWorkspace />}

        {activeFolder && !activeFolder.builtIn && (
          <div className="border border-[#D6D0C6] bg-[#FBF9F5] p-8 sm:p-12 max-w-2xl mx-auto text-center space-y-5">
            <FolderOpen className="w-10 h-10 text-[#78350F] mx-auto" />
            <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#1C1917]">
              {activeFolder.name}
            </h1>
            <div className="font-index text-xs uppercase tracking-[0.14em] text-[#78716C]">
              {activeFolder.author} · {activeFolder.language}
            </div>
            <p className="text-base leading-relaxed text-[#44403C]">
              {activeFolder.editionNote}
            </p>
            <div className="pt-4 flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => openFolder('shelf')}
                className="border border-[#1C1917] px-4 py-2 text-sm font-semibold hover:bg-[#EBE6DF] transition-colors"
              >
                Back to All Folders
              </button>
              <button
                type="button"
                onClick={() => handleDeleteCustomFolder(activeFolder.id)}
                className="inline-flex items-center gap-1.5 text-sm text-[#991B1B] hover:underline"
              >
                <Trash2 className="w-4 h-4" />
                <span>Remove Folder</span>
              </button>
            </div>
          </div>
        )}
      </main>

      {/* Archival Footer */}
      <footer className="border-t border-[#D6D0C6] bg-[#EBE6DF]/40 py-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#57534E]">
          <div>
            Bibliotheca Latina · Folders: Assimil: Latin Without Toil · Epistolarum liber
          </div>
          <div className="font-index text-right">
            Kindle 6": {PDF_META.pageCount} pp. · Assimil A4: {STANDARD_PDF_META.pageCount} pp. · Epistolarum A4: {EPISTOLARUM_PDF_META.pageCount} pp.
          </div>
        </div>
      </footer>
    </div>
  );
}
