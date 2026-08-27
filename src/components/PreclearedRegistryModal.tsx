import React, { useState } from 'react';
import { PreclearedRecord, EntityCategory } from '../types';
import { X, Plus, BookOpenCheck, CheckCircle, FileBadge, ShieldCheck } from 'lucide-react';

interface PreclearedRegistryModalProps {
  records: PreclearedRecord[];
  onClose: () => void;
  onAddRecord: (record: Omit<PreclearedRecord, 'id'>) => void;
}

export const PreclearedRegistryModal: React.FC<PreclearedRegistryModalProps> = ({
  records,
  onClose,
  onAddRecord
}) => {
  const [showAddForm, setShowAddForm] = useState<boolean>(false);
  const [name, setName] = useState<string>('');
  const [key, setKey] = useState<string>('');
  const [category, setCategory] = useState<EntityCategory>('song_composition');
  const [licenseRef, setLicenseRef] = useState<string>('');
  const [holder, setHolder] = useState<string>('');
  const [agreementType, setAgreementType] = useState<string>('Master & Sync Synchronization License');
  const [signedDate, setSignedDate] = useState<string>('2025-02-01');
  const [territory, setTerritory] = useState<string>('Worldwide');
  const [media, setMedia] = useState<string>('All Media in Perpetuity');
  const [note, setNote] = useState<string>('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !key || !licenseRef) return;

    onAddRecord({
      key: key.toLowerCase().trim(),
      name,
      category,
      aliases: [key.toLowerCase().trim(), name.toLowerCase().trim()],
      status: 'cleared',
      licenseRef,
      holder: holder || 'Internal Music/IP Supervisor',
      agreementType,
      signedDate,
      territory,
      media,
      note: note || 'Pre-cleared agreement on file with production counsel.'
    });

    setName('');
    setKey('');
    setLicenseRef('');
    setHolder('');
    setNote('');
    setShowAddForm(false);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/50 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      <div
        id="modal-precleared-registry"
        className="bg-white dark:bg-[#141619] border border-[#EEEEEE] dark:border-[#22252C] rounded-xl w-full max-w-3xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden text-[#111111] dark:text-[#E5E7EB]"
        role="dialog"
      >
        {/* Header */}
        <div className="bg-[#FAFAFA] dark:bg-[#101216] border-b border-[#EEEEEE] dark:border-[#202329] px-6 py-4 flex items-center justify-between gap-4 sticky top-0 z-10">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded bg-[#059669] text-white flex items-center justify-center">
              <BookOpenCheck className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-[#111111] dark:text-[#FFFFFF] tracking-tight">
                Internal Precleared Rights Registry
              </h2>
              <p className="text-xs text-[#717171] dark:text-[#9CA3AF]">
                Items registered here are cleared instantly with zero external search latency.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowAddForm(prev => !prev)}
              className="px-3 py-1.5 rounded text-xs font-medium bg-[#111111] text-white hover:bg-[#222222] dark:bg-[#FFFFFF] dark:text-[#111111] dark:hover:bg-[#F3F4F6] transition-colors flex items-center gap-1.5 font-mono"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{showAddForm ? 'View Registry' : 'Register New License'}</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded text-[#717171] dark:text-[#9CA3AF] hover:bg-[#F3F4F6] dark:hover:bg-[#1F232B] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto space-y-4 flex-1">
          {showAddForm ? (
            <form onSubmit={handleSubmit} className="bg-[#FAFAFA] dark:bg-[#101216] border border-[#EEEEEE] dark:border-[#22252C] rounded-lg p-5 space-y-4 text-xs font-mono">
              <h3 className="font-semibold text-sm text-[#111111] dark:text-[#FFFFFF]">
                Register New Precleared License Agreement
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[#717171] dark:text-[#9CA3AF] mb-1">Entity Display Name *</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Bohemian Rhapsody (Queen)"
                    className="w-full p-2.5 border rounded bg-white dark:bg-[#16181D] border-[#E5E7EB] dark:border-[#2D323C] text-[#111111] dark:text-[#FFFFFF] focus:outline-none focus:border-[#111111] dark:focus:border-white transition-colors"
                    required
                  />
                </div>
                <div>
                  <label className="block text-[#717171] dark:text-[#9CA3AF] mb-1">Match Key / Search Trigger *</label>
                  <input
                    type="text"
                    value={key}
                    onChange={(e) => setKey(e.target.value)}
                    placeholder="e.g. bohemian rhapsody"
                    className="w-full p-2.5 border rounded bg-white dark:bg-[#16181D] border-[#E5E7EB] dark:border-[#2D323C] text-[#111111] dark:text-[#FFFFFF] focus:outline-none focus:border-[#111111] dark:focus:border-white transition-colors"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-[#717171] dark:text-[#9CA3AF] mb-1">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as EntityCategory)}
                    className="w-full p-2.5 border rounded bg-white dark:bg-[#16181D] border-[#E5E7EB] dark:border-[#2D323C] text-[#111111] dark:text-[#FFFFFF] focus:outline-none focus:border-[#111111] dark:focus:border-white transition-colors"
                  >
                    <option value="song_composition">Song / Music Sync</option>
                    <option value="brand_trademark">Brand / Trademark</option>
                    <option value="public_figure">Public Figure Release</option>
                    <option value="archival_footage_photo">Archival Footage</option>
                    <option value="named_location">Location Agreement</option>
                    <option value="artwork_literary">Artwork / Literary</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[#717171] dark:text-[#9CA3AF] mb-1">License Reference ID *</label>
                  <input
                    type="text"
                    value={licenseRef}
                    onChange={(e) => setLicenseRef(e.target.value)}
                    placeholder="e.g. SYNC-2025-0899"
                    className="w-full p-2.5 border rounded bg-white dark:bg-[#16181D] border-[#E5E7EB] dark:border-[#2D323C] text-[#111111] dark:text-[#FFFFFF] focus:outline-none focus:border-[#111111] dark:focus:border-white transition-colors"
                    required
                  />
                </div>
                <div>
                  <label className="block text-[#717171] dark:text-[#9CA3AF] mb-1">Rights Holder</label>
                  <input
                    type="text"
                    value={holder}
                    onChange={(e) => setHolder(e.target.value)}
                    placeholder="e.g. Sony Music Publishing"
                    className="w-full p-2.5 border rounded bg-white dark:bg-[#16181D] border-[#E5E7EB] dark:border-[#2D323C] text-[#111111] dark:text-[#FFFFFF] focus:outline-none focus:border-[#111111] dark:focus:border-white transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[#717171] dark:text-[#9CA3AF] mb-1">License Terms / Supervisor Note</label>
                <textarea
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  rows={2}
                  placeholder="Worldwide theatrical & streaming needle-drop sync license on file..."
                  className="w-full p-2.5 border rounded bg-white dark:bg-[#16181D] border-[#E5E7EB] dark:border-[#2D323C] text-[#111111] dark:text-[#FFFFFF] focus:outline-none focus:border-[#111111] dark:focus:border-white transition-colors"
                />
              </div>

              <div className="flex justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="px-4 py-2 rounded bg-white dark:bg-[#1C1F26] text-[#4B5563] dark:text-[#D1D5DB] border border-[#E5E7EB] dark:border-[#2D323C] hover:bg-[#F3F4F6]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded bg-[#059669] text-white hover:bg-[#047857] transition-colors"
                >
                  Save to Precleared Registry
                </button>
              </div>
            </form>
          ) : (
            <div className="space-y-3">
              {records.map((rec) => (
                <div
                  key={rec.id}
                  className="bg-white dark:bg-[#16181D] border border-[#EEEEEE] dark:border-[#242730] rounded-lg p-4 space-y-2 relative"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <FileBadge className="w-4 h-4 text-[#059669] dark:text-[#34D399]" />
                      <h4 className="font-semibold text-sm text-[#111111] dark:text-[#FFFFFF]">
                        {rec.name}
                      </h4>
                    </div>
                    <span className="font-mono text-xs font-semibold px-2 py-0.5 rounded bg-[#ECFDF5] dark:bg-[#064E3B]/40 text-[#059669] dark:text-[#34D399]">
                      {rec.licenseRef}
                    </span>
                  </div>

                  <p className="text-xs text-[#444444] dark:text-[#CBD5E1] leading-relaxed">
                    {rec.note}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-2 border-t border-[#EEEEEE] dark:border-[#22252C] text-[11px] font-mono text-[#717171] dark:text-[#9CA3AF]">
                    <div>Holder: <strong className="text-[#111111] dark:text-[#FFFFFF]">{rec.holder}</strong></div>
                    <div>Signed: <strong className="text-[#111111] dark:text-[#FFFFFF]">{rec.signedDate}</strong></div>
                    <div>Key: <code className="bg-[#F3F4F6] dark:bg-[#1C202B] px-1.5 py-0.5 rounded text-[#111111] dark:text-[#FFFFFF]">{rec.key}</code></div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
