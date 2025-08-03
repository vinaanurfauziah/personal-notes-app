import React, { useState, useEffect, useContext } from 'react';
import { getArchivedNotes } from '../utils/network-data';
import NoteList from '../components/NoteList';
import { LocaleContext } from '../contexts/LocaleContext';

function ArchivedNotesPage() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const { locale } = useContext(LocaleContext);

  useEffect(() => {
    async function fetchArchivedNotes() {
      const { error, data } = await getArchivedNotes();
      if (!error) {
        setNotes(data);
      }
      setLoading(false);
    }

    fetchArchivedNotes();
  }, []);

  return (
    <section className="archived-notes-page">
      <h2>{locale === 'id' ? 'Catatan Terarsip' : 'Archived Notes'}</h2>
      {loading ? (
        <p>{locale === 'id' ? 'Memuat catatan...' : 'Loading notes...'}</p>
      ) : notes.length > 0 ? (
        <NoteList notes={notes} />
      ) : (
        <p className="notes-list__empty-message">
          {locale === 'id' ? 'Arsip kosong' : 'No archived notes'}
        </p>
      )}
    </section>
  );
}

export default ArchivedNotesPage;
