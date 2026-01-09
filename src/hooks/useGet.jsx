import axios from 'axios';
import React, { useEffect, useState } from 'react'

function useGet({url, id = ""}) {

    const [loading, setLoading] = useState(true)
    const [data, setData] = useState([])
    
   async function getAllData(){
        try{
            let res = await axios.get(`https://dummyjson.com/${url}/${id}`)
            setData(res)
        }catch(err){
            console.log(err);
            
        }finally{
            setLoading(false)
        }
    }

    useEffect(() => {
        getAllData();
    }, [url, id])

  return { loading, data }
}

export default useGet