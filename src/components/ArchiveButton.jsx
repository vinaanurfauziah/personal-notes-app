import React from 'react';
import PropTypes from 'prop-types';
import { FiArchive, FiInbox } from 'react-icons/fi';

function ArchiveButton({ id, onArchive, archived }) {
  return (
    <button className="action" onClick={() => onArchive(id)} title={archived ? 'Batal Arsip' : 'Arsipkan'}>
      {archived ? <FiInbox /> : <FiArchive />}
    </button>
  );
}

ArchiveButton.propTypes = {
  id: PropTypes.string.isRequired,
  onArchive: PropTypes.func.isRequired,
  archived: PropTypes.bool.isRequired,
};

export default ArchiveButton;
