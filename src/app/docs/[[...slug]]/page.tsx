
async function Docs(
    {params}:{
        params:Promise<{slug:string[]}>
    }
) {
    const {slug}=await params
    if(slug?.length==2){
        return(<h1>{slug[0]}{"===>"}{slug[1]}</h1>)
    }if(slug?.length==1){
        return(<h1>{slug[0]}</h1>)
    }
  return (
    <div>
        Docs page
    </div>
  )
}

export default Docs