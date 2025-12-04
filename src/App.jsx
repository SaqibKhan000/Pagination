import axios from 'axios'
import React, { useEffect, useState } from 'react'

const App = () => {

    const [data, setData] = useState([]);
    const [pageNo, setPageNo] = useState(1);

    let fetchData = async () => {
        let res = await axios(`https://picsum.photos/v2/list?page=${pageNo}&limit=5`);
        setData(res.data);
    }

    useEffect(() => {
        fetchData();
    }, [pageNo]);

    let handlePrev = () => {
        setPageNo((prev) => prev - 1);
    }
    let handleNext = () => {
        setPageNo((prev) => prev + 1);
    }

    return (
        <div>
            <div className='flex items-center justify-center gap-10 mt-20'>
                {
                    data.map((item, index) => {
                        return (
                            <img className='w-50 h-50 object-cover rounded-xl' key={index} src={item.download_url} alt='image' />
                        )
                    })
                }
            </div>
            <div className='flex items-center justify-center gap-10 mt-10 text-2xl [&>button]:bg-black/95 text-white [&>button]:p-2 [&>button]:w-30 [&>button]:cursor-pointer'>
                <button className='disabled:bg-black/50 disabled:cursor-not-allowed' disabled={pageNo === 1 ? true : false} onClick={handlePrev}>Prev</button>
                <button>{pageNo}</button>
                <button onClick={handleNext}>Next</button>
            </div>
        </div>
    )
}

export default App
