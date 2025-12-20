import {useState} from "react";
import css from './SearchBar.module.css'
import {IoIosSearch} from "react-icons/io";
import toast, {Toaster} from 'react-hot-toast';
import PropTypes from 'prop-types';

const notify = () => toast.error('Please enter a valid search bar');

const SearchBar = ({onSubmit}) => {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault()
    const form = e.target
    const query = form.elements.query.value

    if (query.trim() === '') {
      notify()
      return;
    }

    setSearchQuery(query)
    onSubmit(query)
    form.reset()
  }

  return (
    <header className={css.header} onSubmit={handleSubmit}>
      <form className={css.form}>
        <input className={css.input}
               value={searchQuery}
               onChange={e => setSearchQuery(e.target.value)}
               name='query'
               type='text'
               autoComplete="off"
               autoFocus
               placeholder="Search images and photos"
        />
        <button className={css.submit} type='submit'>
          <IoIosSearch/>
        </button>
      </form>
    </header>
  )
}

SearchBar.propTypes = {
  onSubmit: PropTypes.func.isRequired
}

export default SearchBar;