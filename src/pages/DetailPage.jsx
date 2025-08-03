import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getNote, deleteNote, archiveNote, unarchiveNote } from '../utils/network-data';
import { showFormattedDate } from '../utils';
import ArchiveButton from '../components/ArchiveButton';
import DeleteButton from '../components/DeleteButton';
import parser from 'html-react-parser';

function DetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [note, setNote] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchNote() {
      const { error, data } = await getNote(id);
      if (!error) {
        setNote(data);
      }
      setLoading(false);
    }

    fetchNote();
  }, [id]);

  const onDelete = async () => {
    const { error } = await deleteNote(id);
    if (!error) {
      navigate('/');
    }
  };

  const onArchiveToggle = async () => {
    const { error } = note.archived
      ? await unarchiveNote(id)
      : await archiveNote(id);
    if (!error) {
      navigate(note.archived ? '/archives' : '/');
    }
  };

  if (loading) {
    return <p>Memuat detail catatan...</p>;
  }

  if (!note) {
    return <p>Catatan tidak ditemukan.</p>;
  }

  return (
    <section className="detail-page">
      <h3 className="detail-page__title">{note.title}</h3>
      <p className="detail-page__date">{showFormattedDate(note.createdAt)}</p>
      <div className="detail-page__body">{parser(note.body)}</div>
      <div className="detail-page__actions">
        <ArchiveButton id={id} onArchive={onArchiveToggle} archived={note.archived} />
        <DeleteButton id={id} onDelete={onDelete} />
      </div>
    </section>
  );
}

export default DetailPage;
