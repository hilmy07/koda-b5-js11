//then catch with set time out

const John = () => {
    new Promise((resolve, _) => {
        setTimeout(() => resolve('John'), 1500);
    })
    .then(result => console.log(result))
    .catch(error => console.error(error));
}

const Ed = () => {
    new Promise((resolve, _) => {
        setTimeout(() => resolve('Ed'), 2000);
    })
    .then(result => console.log(result))
    .catch(error => console.error(error));
}

const Jane = () => {
    new Promise((resolve, _) => {
        setTimeout(() => resolve('Jane'), 500);
    })
    .then(result => console.log(result))
    .catch(error => console.error(error));
}

// console.log("=== output then catch ===");
John();
Ed();
Jane();

// output:
// John
// Ed
// Jane

// pakai async await with set time out

const JohnAsync = async () => {
    try {
        const result = await new Promise((resolve, reject) => {
            const sukses = Boolean(true);
            setTimeout(() => {
                if (sukses) {
                    resolve('John');
                } else {
                    reject('Gagal!');
                }   
            }, 1500);
        });
        console.log(result);
    } catch (error) {
        console.error(error);
    }   
}

const EdAsync = async () => {
    try {
        const result = await new Promise((resolve, reject) => { 
            const sukses = Boolean(true);
            setTimeout(() => {
                if (sukses) {
                    resolve('Ed');
                } else {
                    reject('Gagal!');
                }   
            }, 2000);
        });
        console.log(result);
    } catch (error) {
        console.error(error);
    }       
}

const JaneAsync = async () => {
    try {
        const result = await new Promise((resolve, reject) => {
            const sukses = Boolean(true);
            setTimeout(() => {
                if (sukses) {
                    resolve('Jane');
                }
                else {
                    reject('Gagal!');
                }   
            }, 500);
        });
        console.log(result);
    } catch (error) {
        console.error(error);
    }
}

// console.log("=== output async await ===");
JohnAsync();
EdAsync();
JaneAsync();
