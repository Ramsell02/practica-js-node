async function getProducts() {

    try {
        const response = await fetch('http://localhost:3001/productos',{
            method:'GET',
            headers:{
                'Content-Type': 'application/json'
            }
        })

        const products = await response.json()

        return products


    } catch (error) {

        console.error("error al obtener el producto",error)
        throw error

    }
    
}

export{getProducts}



async function postProducts(productos) {

    try {
        const response = await fetch('http://localhost:3001/productos',{
            method:'POST',
            headers:{
                'Content-Type': 'application/json'
                
            },
            body:JSON.stringify(productos)

        })

        const products = await response.json()

        return products


    } catch (error) {

        console.error("error al agregar el producto",error)
        throw error

    }
    
}

export{postProducts}




async function putProducts(productos,id) {

    try {
        const response = await fetch('http://localhost:3001/productos/'+id,{
            method:'PUT',
            headers:{
                'Content-Type': 'application/json'
                
            },
            body:JSON.stringify(productos)

        })

        const products = await response.json()

        return products


    } catch (error) {

        console.error("error al editar el producto",error)
        throw error

    }
    
}

export{putProducts}



async function deleteProducts(id) {

    try {
        const response = await fetch('http://localhost:3001/productos/'+id,{
            method:'DELETE',
            headers:{
                'Content-Type': 'application/json'
                
            },
           

        })

        const products = await response.json()

        return products


    } catch (error) {

        console.error("error al eliminar el producto",error)
        throw error

    }
    
}

export{deleteProducts}