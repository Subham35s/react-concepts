import React, { useEffect, useState } from 'react'

const AxiosConcept = () => {
    const [products, setProductes] = useState([])

    //! axois is alibary. it is used to handle the api/http request in frontend
    // http have five method(
    //1- GET, 2- POST, 3- PUT(), 4-PATCH(FULLY UPDATEo) --PARCIAL UPADATE(REPLACE THE SPECIFIC NAME ONLY), 5- DELETE )

    const fdata = async () => {
        const { data } = await axios.get("https://fakestoreapi.com/products")
        setProductes(data)
    }

    useEffect(() => {
        fdata()
    }, [])
    return (
        <div>
            <h1>AxiosConcept</h1>
            {products.length === 0 ? (<h1>Loding...</h1>
            ) : (
                products.map((product, idx) => {
                    return <h3 key={id} >{product.title}</h3>
                })
            )}


        </div>
    )
}

export default AxiosConcept
