function bookService(serviceName, callback){
    console.log(`${serviceName} ki booking ho rhi hai...`);

    setTimeout(() => {
        console.log("Booking confirmed!");
        callback(); // Kaam khatam hone ke badd callback hua
    }, 2000);
}


bookService("Pipe Leakage", () => {
    console.log("Technician ko notification bhej diya gaya!");
});cs