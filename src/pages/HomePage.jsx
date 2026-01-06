import SearchBar from '../components/SearchBar'
import Tabs from '../components/Tabs'
import ResultGrid from '../components/ResultGrid'
import {useSelector} from 'react-redux'

const HomePage = () => {
    const query = useSelector((state) => state.search.query);

    return (
        <div>

            <SearchBar />
            {query != ''? <div><Tabs/>   <ResultGrid /></div>:''}
          
        </div>
    )
}

export default HomePage