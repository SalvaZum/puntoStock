export function formatDate(){
    const fecha = new Date();

    const dd = String(fecha.getDate()).padStart(2, '0');
    const mm = String(fecha.getMonth() + 1).padStart(2, '0');
    const yyyy = fecha.getFullYear();
    
    return yyyy+'-'+mm+'-'+dd
}