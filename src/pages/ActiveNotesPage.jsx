import React, { useState, useEffect } from 'react';
import { getActiveNotes } from '../utils/network-data';
import NoteList from '../components/NoteList';
import { useSearchParams } from 'react-router-dom';
import { useContext } from 'react';
import { LocaleContext } from '../contexts/LocaleContext';

function ActiveNotesPage() {
  const { locale } = useContext(LocaleContext);

  const [searchParams, setSearchParams] = useSearchParams();
  const keywordFromParams = searchParams.get('keyword') || '';
  const [keyword, setKeyword] = useState(keywordFromParams);

  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);

  // ambil data dari RESTful API
  useEffect(() => {
    async function fetchNotes() {
      const { error, data } = await getActiveNotes();
      if (!error) {
        setNotes(data);
      }
      setLoading(false);
    }

    fetchNotes();
  }, []);

  // filter berdasarkan keyword
  const filteredNotes = keyword
    ? notes.filter((note) =>
        note.title.toLowerCase().includes(keyword.toLowerCase())
      )
    : notes;

  useEffect(() => {
    if (keyword) {
      setSearchParams({ keyword });
    } else {
      setSearchParams({});
    }
  }, [keyword, setSearchParams]);

  function onKeywordChange(event) {
    setKeyword(event.target.value);
  }

  return (
    <section className="active-notes-page">
      <h2>{locale === 'id' ? 'Catatan Aktif' : 'Active Notes'}</h2>
<input
  type="text"
  placeholder={locale === 'id' ? 'Cari catatan berdasarkan judul...' : 'Search notes by title...'}
  value={keyword}
  onChange={onKeywordChange}
/>


{loading ? (
  <p>{locale === 'id' ? 'Memuat catatan...' : 'Loading notes...'}</p>
) : filteredNotes.length > 0 ? (
  <NoteList notes={filteredNotes} />
) : (
  <p className="notes-list-empty">
    {locale === 'id' ? 'Tidak ada catatan' : 'No notes found'}
  </p>
)}

    </section>
  );
}

export default ActiveNotesPage;
