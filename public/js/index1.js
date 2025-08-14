

import { getProducts,postProducts,putProducts,deleteProducts } from "../services/peticionesProductos.js";

const producto=document.getElementById("producto");
const precio=document.getElementById("precio");
const stock=document.getElementById("stock");
const categoria=document.getElementById("categoria");
const boton=document.getElementById("boton");
const gondola=document.getElementById("gondola");


boton.addEventListener("click",async function () {

    const unidad={
        producto:producto.value,
        precio:precio.value,
        stock:stock.value,
        categoria:categoria.value,
    }
    
    const productocreado =await postProducts(unidad)
   
    history.go(0)
    
})
        
async function datosProductos() {
    const datosProductosRecibidos= await getProducts()
   gondola.textContent=""
    const listaProductos=datosProductosRecibidos.map(elemento => {
       
             let lista=document.createElement("p")
            const botonEditar =document.createElement("button");
            const botoneliminar =document.createElement("button");
            botonEditar.textContent="Editar";
            botoneliminar.textContent="Eliminar";
            lista.textContent=elemento.producto + " ₡" + elemento.precio + " (" + elemento.stock + " en stock) " + elemento.categoria
            
        
            gondola.appendChild(lista)
            gondola.appendChild(botonEditar)
            gondola.appendChild(botoneliminar)

        


            botoneliminar.addEventListener("click",async function () {

                 deleteProducts(elemento.id)
                 alert("producto eliminado")
                gondola.removeChild(botonEditar);
                gondola.removeChild(botoneliminar);
                gondola.removeChild(lista);
                
            })



            botonEditar.addEventListener("click",async function () { 
                
                const datoEditado=prompt("Editar producto", elemento.producto);
                const datoEditado2=prompt("Editar precio", elemento.precio);
                const datoEditado3=prompt("editar stock", elemento.stock);
                const datoEditado4=prompt("editar categoria", elemento.categoria)

                const ProducAct={
                    producto:datoEditado,
                    precio:datoEditado2,
                    stock:datoEditado3,
                    categoria:datoEditado4,
                }
                    

                 putProducts(ProducAct,elemento.id)
                    alert("producto Actualizado")
                datosProductos()
                  
            })

    })
    
    
}
datosProductos()