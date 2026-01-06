import { fetchGIF, fetchPhotos, fetchVideos } from '../api/mediaApi'
import { setQuery, setLoading, setError, setResults } from '../redux/features/searchSlice'
import { useDispatch, useSelector } from 'react-redux'
import { useEffect } from 'react'
import ResultCards from './ResultCards'

const ResultGrid = () => {
    const dispatch = useDispatch();

    const { query, activeTab, results, error, loading } = useSelector((store) => store.search)

    useEffect(function () {
        if (!query) return
        const getData = async () => {
            try {
                dispatch(setLoading())
                let data = []
                if (activeTab == 'photos') {
                    let response = await fetchPhotos(query)
                    data = response.results.map((item) => ({
                        id: item.id,
                        type: 'photo',
                        thumbnail: item.urls.small,
                        src: item.urls.full,
                        title: item.alt_description,
                        url:item.links.html
                    }))
                }
                if (activeTab == 'videos') {
                    let response = await fetchVideos(query)
                    data = response.videos.map((item) => ({
                        id: item.id,
                        type: 'video',
                        thumbnail: item.image,
                        src: item.video_files[0].link,
                        title: item.user.name || 'Video',
                        url:item.url
                    }))
                }
                if (activeTab == 'gif') {
                    let response = await fetchGIF(query)
                    data = response.results.map((item) => ({
                        id: item.id,
                        type: 'GIF',
                        thumbnail: item.media_formats.tinygif.url,
                        src: item.media_formats.gif.url,
                        title: item.title || 'GIF',
                        url:item.url
                    }))
                }
                dispatch(setResults(data))
            } catch (error) {
                dispatch(setError(error.message))
            }
        }
        getData()
    }, [query, activeTab , dispatch])

    if (error) return <h1>Error</h1>
    if (loading) return <h1>Loading...</h1>

    return (
<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4 px-6 py-10 bg-gray-900">
            {results.map((item, idx) => {
                return <div key={idx}>
                    <ResultCards item={item} />
                </div>
            })}


        </div>
    )
}

export default ResultGrid