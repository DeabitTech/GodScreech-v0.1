

export const estimateGas = (web3,contract,sender,methodName,...params) => {
    
    //console.log(contract._address,sender,...params);
    let promise
    switch(methodName) {
        case "artistConf":
            promise= new Promise((resolve,reject)=>{
                web3.eth.getGasPrice().then(gasPrice=>{
                    console.log('alloraa ', params)
                    contract.methods.artistConf(...params).estimateGas({from:sender})
                    .then(estimateGas=>{
                        //const txPriceWei = (estimateGas * gasPrice);
                        const txPriceEth = web3.utils.fromWei(estimateGas.toString(), 'ether');
                        const txPriceUSD = txPriceEth * 1800;//da capire
                        //console.log({txPriceWei,txPriceEth,txPriceUSD})
                        
                        
                        console.log('ma quindidfdfdfdf ', estimateGas,txPriceEth,txPriceUSD, gasPrice)
                        resolve({estimateGas,txPriceEth,txPriceUSD,gasPrice});
                    })
                    .catch(error => {
                        console.log(error)
                        reject(error.message||error);
                    })
                    
                })
            })
            break
            
        case "artistStrategy":
            promise= new Promise((resolve,reject)=>{
                web3.eth.getGasPrice().then(gasPrice=>{
                    //console.log('alloraa ', gasPrice)
                    contract.methods.artistStrategy().estimateGas({from:sender})
                    .then(estimateGas=>{
                        //const txPriceWei = (estimateGas * gasPrice);
                        const txPriceEth = web3.utils.fromWei(estimateGas.toString(), 'ether');
                        const txPriceUSD = txPriceEth * 1800;//da capire
                        //console.log({txPriceWei,txPriceEth,txPriceUSD})
                        
                        
                        resolve({estimateGas,txPriceEth,txPriceUSD,gasPrice});
                    })
                    .catch(error => {
                        reject(error.message||error);
                    })
                    
                })
            })
            break
        case "artistVault":
            promise= new Promise((resolve,reject)=>{
                web3.eth.getGasPrice().then(gasPrice=>{
                    //console.log('alloraa ', gasPrice)
                    contract.methods.artistVault(...params).estimateGas({from:sender})
                    .then(estimateGas=>{
                        //const txPriceWei = (estimateGas * gasPrice);
                        const txPriceEth = web3.utils.fromWei(estimateGas.toString(), 'ether');
                        const txPriceUSD = txPriceEth * 1800;//da capire
                        //console.log({txPriceWei,txPriceEth,txPriceUSD})
                        
                        
                        resolve({estimateGas,txPriceEth,txPriceUSD,gasPrice});
                    })
                    .catch(error => {
                        reject(error.message||error);
                    })
                    
                })
            })
            break

        
    }
    return promise

    
 
        
}