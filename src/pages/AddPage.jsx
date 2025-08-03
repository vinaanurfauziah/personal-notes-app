import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { addNote } from '../utils/network-data';
import NoteInput from '../components/NoteInput';
import { LocaleContext } from '../contexts/LocaleContext';

function AddPage() {
  const navigate = useNavigate();
  const { locale } = useContext(LocaleContext);

  async function onAddNoteHandler(note) {
    const { error } = await addNote(note);
    if (!error) {
      navigate('/');
    } else {
      alert(locale === 'id' ? 'Gagal menambahkan catatan!' : 'Failed to add note!');
    }
  }

  return (
    <section>
      <h2>{locale === 'id' ? 'Tambah Catatan Baru' : 'Add New Note'}</h2>
      <NoteInput addNote={onAddNoteHandler} locale={locale} />
    </section>
  );
}

export default AddPage;
