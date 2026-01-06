import { useState } from 'react'
import { useDispatch } from 'react-redux';
import {setQuery} from '../redux/features/searchSlice'

const SearchBar = () => {
  const [text, settext] = useState('');

  const dispatch = useDispatch();

  const submitHandler = (e) => {
    e.preventDefault();
    dispatch(setQuery(text));
    settext('');

  }
  return (
    <div>

      <form className='flex gap-5 p-10 bg-gray-900' onSubmit={(e) => {
        submitHandler(e)
      }}>
        <input
          required
          value={text}
          onChange={(e) => {
            settext(e.target.value)
          }}
          className='w-full border-2 px-4 py-2 text-xl rounded outline-none'
          type="text"
          placeholder='Search Anything... ' />
        <button className='active:scale-095 cursor-pointer border-2 px-4 py-2 text-xl rounded outline-none'
        >Search</button>

      </form>

    </div>
  )
}

export default SearchBar