
export async function maskCredentials(element, elementValue){
    await element.evaluate((e, val) => { 
        e.value = val; 
        e.dispatchEvent(new Event('input', { bubbles: true })); 
    }, elementValue);
}