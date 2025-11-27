

const scriptsInEvents = {

	async ["E-Gameplay_Event2_Act1"](runtime, localVars)
	{
		
	},

	async ["E-Gameplay_Event2_Act2"](runtime, localVars)
	{
		const secretKey = runtime.globalVars.signatureKey 
		const Timestamp = Date.now()
		const encoder = new TextEncoder()
		
		
		const byteToBase64 = byte => {
		  return btoa(String.fromCharCode(...new Uint8Array(byte))); 
		};
		
		const generateSignature = async (payload) => {
		let signature = ''
		    const messageUint8Array = encoder.encode(JSON.stringify(payload).replaceAll('"', "'"))
		    const keyUint8Array = encoder.encode(secretKey)
		
		    // Import the secretKey as a CryptoKey
		    const cryptoKey = await window.crypto.subtle.importKey(
		        'raw', keyUint8Array, { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']
		    )
		
		    // Sign the message with HMAC
		    const signatureBytes = await window.crypto.subtle.sign('HMAC', cryptoKey, messageUint8Array)
		
		    // Convert signature to Base64 and store in global variable
		    signature = byteToBase64(signatureBytes)
		return signature
		}
		
		let dataObj = {
		    "game_id": runtime.globalVars.gameId ,
		};
		console.log("dataObj", dataObj)
		
		generateSignature(dataObj).then(sign => {
		    runtime.globalVars.signatureBurnpoint = sign;
			console.log("signatureBurnpoint",  runtime.globalVars.signatureBurnpoint)
		});
		
		
	},

	async ["E-Gameplay_Event5_Act1"](runtime, localVars)
	{
		const secretKey = runtime.globalVars.signatureKey 
		const Timestamp = Date.now()
		const encoder = new TextEncoder()
		
		
		const byteToBase64 = byte => {
		  return btoa(String.fromCharCode(...new Uint8Array(byte))); 
		};
		
		const generateSignature = async (payload) => {
		let signature = ''
		    const messageUint8Array = encoder.encode(JSON.stringify(payload).replaceAll('"', "'"))
		    const keyUint8Array = encoder.encode(secretKey)
		
		    // Import the secretKey as a CryptoKey
		    const cryptoKey = await window.crypto.subtle.importKey(
		        'raw', keyUint8Array, { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']
		    )
		
		    // Sign the message with HMAC
		    const signatureBytes = await window.crypto.subtle.sign('HMAC', cryptoKey, messageUint8Array)
		
		    // Convert signature to Base64 and store in global variable
		    signature = byteToBase64(signatureBytes)
		return signature
		}
		let dataEarnpoint = {
		    "point_received": runtime.globalVars.playerPoint ,
			"log_id": runtime.globalVars.log_id ,
		};
		
		console.log("dataEarnpoint", dataEarnpoint )
		
		generateSignature(dataEarnpoint).then(sign => {
		    runtime.globalVars.signatureEurnpoint = sign;
			console.log("signatureEurnpoint",  runtime.globalVars.signatureEurnpoint )
			
		});
		
		//     runtime.globalVars.signature = byteToBase64("test") ;
	},

	async ["E-Splash_Event4_Act1"](runtime, localVars)
	{
		
	},

	async ["E-Splash_Event4_Act2"](runtime, localVars)
	{
		const secretKey = runtime.globalVars.signatureKey 
		const Timestamp = Date.now()
		const encoder = new TextEncoder()
		
		const byteToBase64 = byte => {
		  return btoa(String.fromCharCode(...new Uint8Array(byte))); // Do NOT remove padding
		};
		
		const generateSignature = async (payload) => {
		let signature = ''
		    const messageUint8Array = encoder.encode(payload)
		    const keyUint8Array = encoder.encode(secretKey)
		
		    // Import the secretKey as a CryptoKey
		    const cryptoKey = await window.crypto.subtle.importKey(
		        'raw', keyUint8Array, { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']
		    )
		
		    // Sign the message with HMAC
		    const signatureBytes = await window.crypto.subtle.sign('HMAC', cryptoKey, messageUint8Array)
		
		    // Convert signature to Base64 and store in global variable
		    signature = byteToBase64(signatureBytes)
		return signature
		}
		
		generateSignature("?name=space").then(sign => {
		    runtime.globalVars.signature = sign;  // บันทึกลง Global Variable
		});
		
		//     runtime.globalVars.signature = byteToBase64("test") ;
	}
};

self.C3.ScriptsInEvents = scriptsInEvents;
