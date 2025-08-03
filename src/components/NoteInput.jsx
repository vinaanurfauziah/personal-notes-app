import React from 'react'; 
import PropTypes from 'prop-types';

class NoteInput extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      title: '',
      body: '',
    };

    this.bodyRef = React.createRef();

    this.onTitleChange = this.onTitleChange.bind(this);
    this.onBodyInput = this.onBodyInput.bind(this);
    this.onSubmit = this.onSubmit.bind(this);
    this.formatText = this.formatText.bind(this);
  }

  onTitleChange(event) {
    this.setState({ title: event.target.value });
  }

  onBodyInput(event) {
    this.setState({ body: event.target.innerHTML });
  }

  onSubmit(event) {
    event.preventDefault();
    this.props.addNote(this.state);
    this.setState({ title: '', body: '' });
    if (this.bodyRef.current) {
      this.bodyRef.current.innerHTML = '';
    }
  }

  formatText(command, value = null) {
    document.execCommand(command, false, value);
    this.bodyRef.current.focus();
  }

  render() {
    const { locale } = this.props;

    return (
      <form className="add-new-page__input" onSubmit={this.onSubmit}>
        <input
          className="add-new-page__input__title"
          type="text"
          placeholder={locale === 'id' ? 'Judul' : 'Title'}
          value={this.state.title}
          onChange={this.onTitleChange}
        />

        <div className="toolbar">
          <button type="button" onClick={() => this.formatText('bold')}><strong>B</strong></button>
          <button type="button" onClick={() => this.formatText('italic')}><em>I</em></button>
          <button type="button" onClick={() => this.formatText('underline')}><u>U</u></button>
          <button type="button" onClick={() => this.formatText('strikeThrough')}><s>S</s></button>
          <button type="button" onClick={() => this.formatText('insertOrderedList')}>OL</button>
          <button type="button" onClick={() => this.formatText('insertUnorderedList')}>UL</button>
          <button type="button" onClick={() => this.formatText('formatBlock', '<h1>')}>H1</button>
        </div>


        <div
          className="add-new-page__input__body"
          data-placeholder={locale === 'id' ? 'Isi catatan...' : 'Write your note...'}
          contentEditable
          onInput={this.onBodyInput}
          ref={this.bodyRef}
        ></div>

        <button type="submit" style={{ marginTop: '10px' }}>
          {locale === 'id' ? 'Tambah' : 'Add'}
        </button>
      </form>
    );
  }
}

NoteInput.propTypes = {
  addNote: PropTypes.func.isRequired,
  locale: PropTypes.string.isRequired,
};

export default NoteInput;
