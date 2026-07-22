export const fetcher = async (url) => {
    const res = await fetch(url);
    if(!res.ok) {
        throw new Error("Unable to fetch the data !!!");
    }
    return res.json();
}