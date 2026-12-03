const API_URL="http://192.168.3.20:3000/api/flowers";

const getFlowers=async()=>{
    const response=await fetch(API_URL);
    
    return await response.json();    
};

const createFlowers=async(flower)=>{
    const response=await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type" : "application/json",
        },
        body: JSON.stringify(flower),
    });
    return await response.json();  
};

const deleteFlowers=async(id)=>{
    const response=await fetch(API_URL + "/" + id,{
        method: "DELETE",
    })
    return await response.json();
};

export{getFlowers, createFlowers, deleteFlowers};