// import React, { useState } from 'react'

// const Child = () => {
//     const [text,setText]=useState("")
//     const [store,setStore]=useState([])
//     const [id,setId]=useState(1)
//     const [dlt,setDlt]=useState([])

//     const handleAdd = ()=>{
//         if(text.trim()==="")return;
//         setStore([...store,{id:id,text:text}]);
//         setId(id+1)
//         setText("")

//     }
//     const handledlt = (d)=>{
//         setStore(store.filter((item)=>item.id!==d.id))
//         setDlt([...dlt,{dlttext:d.text,dltid:d.id}])
//     }

//     const handleUndo = ( dl)=>{
//       setDlt(dlt.filter((item)=>item.dltid!==dl.dltid))
//       setStore([...store,{id:dl.dltid,text:dl.dlttext}])
//     }
//   return (
//     <div>
//       <input type='text' value={text} onChange={(e)=>setText(e.target.value)} />
//       <button onClick={handleAdd}>Add</button>
//      <ul>
//         {store.map((d)=>(
//             <li key={d.id}>{d.text}  
//                <button onClick={()=>handledlt(d)}>Delete</button></li>
//         ))}
//       </ul>
//       <ul>
//         <h1>deleted</h1>
//         {dlt.map((dl)=>(
//         <li key={dl.dltid}>{dl.dlttext} <button onClick={()=>handleUndo(dl)}>undo</button></li>
//         ))}
//       </ul>
//     </div>
//   )
// }

// export default Child


// import React, { useState } from 'react'

// const Child = () => {
//    const [text,setText]=useState("");
//    const [store,setStore]=useState([])
//    const [id,setId]=useState(1)
//    const [dlt,setdlt]=useState([])
  
//    const handleAdd = ()=>{
//     if(text.trim()==="")return;
//     setStore([...store,{id:id,text:text}])
//     setId(p=>p+1);
//     setText("")
//    }
// const handledlt =(item) =>{
//    setStore(store.filter(i=>i.id!==item.id))
//    setdlt([...dlt,{id:item.id,text:item.text}])
   
// }
// const handleundo = (item)=>{
//     setStore([...store,{id:item.id,text:item.text}])
//     setdlt(dlt.filter((i)=>i.id!==item.id))
// }

//   return (
//     <div>
//       <input type='text' value={text} onChange={(e)=>setText(e.target.value)}/>
//       <button onClick={handleAdd}>Add</button>
//       <div>
//         {store.map((item)=>(
//             <li key={item.id}>{item.text} <button onClick={()=>handledlt(item)}>Delete</button></li>
//         ))}
//       </div>
//       <br />
//       <br />
//       <br />

//       <div>
//         <ul>
//         {dlt.map((item)=>(
//             <li key={item.id}>
//                 {item.text}
//                 <button onClick={()=>handleundo(item)}>undo</button>
//             </li>
//         ))}
//         </ul>
//       </div>
//     </div>
//   )
// }


// export default Child


import React, { useEffect, useState } from 'react'

const Child = () => {
    const [light,setLight]=useState("red");

    useEffect(()=>{
        if(light==="red"){
            setTimeout(()=>{
                setLight("yellow")
            },1000)
        }
       else if(light==="yellow"){
            setTimeout(()=>{
                setLight("green")
            },2000)
        }
       else if(light==="green"){
            setTimeout(()=>{
                setLight("red")
            },6000)
        }
    },[light])
  return (
    <div>
      <h1>Trafic Light</h1>
      <div style={{width:"100px",height:"350px",backgroundColor:"black"}}>
        <div style={{width:"100px",height:"100px",borderRadius:"100px", backgroundColor:light==="red"?"red":"black"}}>

        </div>
        <div style={{width:"100px",height:"100px",borderRadius:"100px", backgroundColor:light==="yellow"?"yellow":"black"}}>

        </div>
        <div style={{width:"100px",height:"100px",borderRadius:"100px", backgroundColor:light==="green"?"green":"black"}}>

        </div>
      </div>
    </div>
  )
}

export default Child

