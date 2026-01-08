// import { useState, useRef } from 'react';

// export default function QRCodeGenerator() {
//   const [text, setText] = useState('');
//   const [logo, setLogo] = useState(null);
//   const [logoPreview, setLogoPreview] = useState('');
//   const [qrCode, setQrCode] = useState('');
//   const canvasRef = useRef(null);

//   const handleLogoUpload = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       setLogo(file);
//       const reader = new FileReader();
//       reader.onloadend = () => {
//         setLogoPreview(reader.result);
//       };
//       reader.readAsDataURL(file);
//     }
//   };

//   const generateQR = () => {
//     if (!text.trim()) {
//       alert('Please enter some text or URL!');
//       return;
//     }
    
//     const canvas = canvasRef.current;
//     const ctx = canvas.getContext('2d');
//     const size = 400;
//     canvas.width = size;
//     canvas.height = size;

//     // Generate QR code
//     const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${encodeURIComponent(text)}`;
    
//     const qrImage = new Image();
//     qrImage.crossOrigin = 'anonymous';
//     qrImage.onload = () => {
//       // Draw QR code
//       ctx.drawImage(qrImage, 0, 0, size, size);

//       // If logo exists, draw it in center
//       if (logoPreview) {
//         const logoImg = new Image();
//         logoImg.onload = () => {
//           const logoSize = size * 0.2; // Logo will be 20% of QR size
//           const x = (size - logoSize) / 2;
//           const y = (size - logoSize) / 2;
          
//           // Draw white background for logo
//           ctx.fillStyle = 'white';
//           ctx.fillRect(x - 10, y - 10, logoSize + 20, logoSize + 20);
          
//           // Draw logo
//           ctx.drawImage(logoImg, x, y, logoSize, logoSize);
          
//           // Update QR code display
//           setQrCode(canvas.toDataURL('image/png'));
//         };
//         logoImg.src = logoPreview;
//       } else {
//         setQrCode(canvas.toDataURL('image/png'));
//       }
//     };
//     qrImage.src = qrUrl;
//   };

//   const downloadQR = () => {
//     if (!qrCode) {
//       alert('Please generate QR code first!');
//       return;
//     }

//     const link = document.createElement('a');
//     link.href = qrCode;
//     link.download = 'qrcode-with-logo.png';
//     document.body.appendChild(link);
//     link.click();
//     document.body.removeChild(link);
//   };

//   const clearLogo = () => {
//     setLogo(null);
//     setLogoPreview('');
//   };

//   return (
//     <div className="min-h-screen  bg-gradient-to-br from-blue-600 via-purple-600 to-pink-500 flex items-center justify-center p-4">
//       <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full">
//         <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">
//           QR Code Generator
//         </h1>
        
//         <div className="space-y-4">
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">
//               Enter Text or URL:
//             </label>
//             <input
//               type="text"
//               value={text}
//               onChange={(e) => setText(e.target.value)}
//               placeholder="https://example.com"
//               className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition"
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">
//               Upload Logo (Optional):
//             </label>
//             <div className="flex items-center gap-2">
//               <input
//                 type="file"
//                 accept="image/*"
//                 onChange={handleLogoUpload}
//                 className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-purple-50 file:text-purple-700 hover:file:bg-purple-100 cursor-pointer"
//               />
//               {logoPreview && (
//                 <button
//                   onClick={clearLogo}
//                   className="px-3 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 text-sm"
//                 >
//                   Clear
//                 </button>
//               )}
//             </div>
//             {logoPreview && (
//               <div className="mt-2 flex justify-center">
//                 <img
//                   src={logoPreview}
//                   alt="Logo preview"
//                   className="w-16 h-16 object-contain border-2 border-gray-200 rounded-lg p-1"
//                 />
//               </div>
//             )}
//           </div>

//           <button
//             onClick={generateQR}
//             className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-200 transform hover:scale-105 active:scale-95"
//           >
//             Generate QR Code
//           </button>

//           {qrCode && (
//             <div className="mt-6 space-y-4">
//               <div className="flex justify-center">
//                 <div className="bg-white p-4 rounded-lg shadow-md">
//                   <img
//                     src={qrCode}
//                     alt="QR Code"
//                     className="w-64 h-64"
//                   />
//                 </div>
//               </div>

//               <button
//                 onClick={downloadQR}
//                 className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-200 transform hover:scale-105 active:scale-95"
//               >
//                 Download PNG
//               </button>
//             </div>
//           )}
//         </div>

//         <canvas ref={canvasRef} style={{ display: 'none' }} />

//         <div className="mt-6 text-center text-sm text-gray-600">
//           <p>Add a logo to make your QR code branded!</p>
//         </div>
//       </div>
//     </div>
//   );
// }




























// ? link  or  logo add karne se qr ban  jata hai or  usko  download bhi kar skte hai 
// import { useState, useRef, useEffect } from 'react';
// import QRCode from 'qrcode';

// export default function QRCodeGenerator() {
//   const [text, setText] = useState('');
//   const [logo, setLogo] = useState(null);
//   const [logoPreview, setLogoPreview] = useState('');
//   const [qrCode, setQrCode] = useState('');
//   const canvasRef = useRef(null);

//   const handleLogoUpload = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       setLogo(file);
//       const reader = new FileReader();
//       reader.onloadend = () => {
//         setLogoPreview(reader.result);
//       };
//       reader.readAsDataURL(file);
//     }
//   };

//   const generateQR = async () => {
//     if (!text.trim()) {
//       alert('Please enter some text or URL!');
//       return;
//     }
    
//     const canvas = canvasRef.current;
//     const size = 400;
    
//     try {
//       // Generate QR code on canvas using qrcode library
//       await QRCode.toCanvas(canvas, text, {
//         width: size,
//         margin: 2,
//         color: {
//           dark: '#000000',
//           light: '#FFFFFF'
//         }
//       });

//       // If logo exists, draw it in center
//       if (logoPreview) {
//         const ctx = canvas.getContext('2d');
//         const logoImg = new Image();
        
//         logoImg.onload = () => {
//           const logoSize = size * 0.2; // Logo will be 20% of QR size
//           const x = (size - logoSize) / 2;
//           const y = (size - logoSize) / 2;
          
//           // Draw white circular background for logo
//           ctx.fillStyle = 'white';
//           ctx.beginPath();
//           ctx.arc(size / 2, size / 2, logoSize / 2 + 10, 0, 2 * Math.PI);
//           ctx.fill();
          
//           // Draw logo
//           ctx.save();
//           ctx.beginPath();
//           ctx.arc(size / 2, size / 2, logoSize / 2, 0, 2 * Math.PI);
//           ctx.clip();
//           ctx.drawImage(logoImg, x, y, logoSize, logoSize);
//           ctx.restore();
          
//           // Update QR code display
//           setQrCode(canvas.toDataURL('image/png'));
//         };
//         logoImg.src = logoPreview;
//       } else {
//         setQrCode(canvas.toDataURL('image/png'));
//       }
//     } catch (error) {
//       console.error('Error generating QR code:', error);
//       alert('Error generating QR code. Please try again.');
//     }
//   };

//   const downloadQR = () => {
//     if (!qrCode) {
//       alert('Please generate QR code first!');
//       return;
//     }

//     const link = document.createElement('a');
//     link.href = qrCode;
//     link.download = 'qrcode-with-logo.png';
//     document.body.appendChild(link);
//     link.click();
//     document.body.removeChild(link);
//   };

//   const clearLogo = () => {
//     setLogo(null);
//     setLogoPreview('');
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-600 via-purple-600 to-pink-500 flex items-center justify-center p-4">
//       <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-xl w-full">
//         <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">
//           QR Code Generator
//         </h1>
        
//         <div className="space-y-4">
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">
//               Enter Text or URL:
//             </label>
//             <input
//               type="text"
//               value={text}
//               onChange={(e) => setText(e.target.value)}
//               placeholder="https://example.com"
//               className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition"
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">
//               Upload Logo (Optional):
//             </label>
//             <div className="flex items-center gap-2">
//               <input
//                 type="file"
//                 accept="image/*"
//                 onChange={handleLogoUpload}
//                 className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-purple-50 file:text-purple-700 hover:file:bg-purple-100 cursor-pointer"
//               />
//               {logoPreview && (
//                 <button
//                   onClick={clearLogo}
//                   className="px-3 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 text-sm"
//                 >
//                   Clear
//                 </button>
//               )}
//             </div>
//             {logoPreview && (
//               <div className="mt-2 flex justify-center">
//                 <img
//                   src={logoPreview}
//                   alt="Logo preview"
//                   className="w-16 h-16 object-contain border-2 border-gray-200 rounded-lg p-1"
//                 />
//               </div>
//             )}
//           </div>

//           <button
//             onClick={generateQR}
//             className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-200 transform hover:scale-105 active:scale-95"
//           >
//             Generate QR Code
//           </button>

//           {qrCode && (
//             <div className="mt-6 space-y-4">
//               <div className="flex justify-center">
//                 <div className="bg-white p-4 rounded-lg shadow-md">
//                   <img
//                     src={qrCode}
//                     alt="QR Code"
//                     className="w-64 h-64"
//                   />
//                 </div>
//               </div>

//               <button
//                 onClick={downloadQR}
//                 className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-200 transform hover:scale-105 active:scale-95"
//               >
//                 Download PNG
//               </button>
//             </div>
//           )}
//         </div>

//         <canvas ref={canvasRef} style={{ display: 'none' }} />
//       </div>
//     </div>
//   );
// }




// !  user  sab  kuch apne  hisab se  select kar  skta hai  qr  me  kya  dalna  hai

// import { useState, useRef } from 'react';
// import QRCode from 'qrcode';

// export default function QRCodeGenerator() {
//   const [text, setText] = useState('');
//   const [logo, setLogo] = useState(null);
//   const [logoPreview, setLogoPreview] = useState('');
//   const [qrCode, setQrCode] = useState('');
  
//   // QR Customization Options
//   const [qrColor, setQrColor] = useState('#000000');
//   const [bgColor, setBgColor] = useState('#FFFFFF');
//   const [dotStyle, setDotStyle] = useState('square');
//   const [logoShape, setLogoShape] = useState('circle');
//   const [logoBgColor, setLogoBgColor] = useState('#FFFFFF');
//   const [borderWidth, setBorderWidth] = useState(8);
  
//   const canvasRef = useRef(null);

//   const handleLogoUpload = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       setLogo(file);
//       const reader = new FileReader();
//       reader.onloadend = () => {
//         setLogoPreview(reader.result);
//       };
//       reader.readAsDataURL(file);
//     }
//   };

//   const drawRoundedRect = (ctx, x, y, width, height, radius) => {
//     ctx.beginPath();
//     ctx.moveTo(x + radius, y);
//     ctx.lineTo(x + width - radius, y);
//     ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
//     ctx.lineTo(x + width, y + height - radius);
//     ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
//     ctx.lineTo(x + radius, y + height);
//     ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
//     ctx.lineTo(x, y + radius);
//     ctx.quadraticCurveTo(x, y, x + radius, y);
//     ctx.closePath();
//   };

//   const generateQR = async () => {
//     if (!text.trim()) {
//       alert('Please enter some text or URL!');
//       return;
//     }
    
//     const canvas = canvasRef.current;
//     const size = 400;
    
//     try {
//       // Generate QR code with custom colors
//       await QRCode.toCanvas(canvas, text, {
//         width: size,
//         margin: 2,
//         color: {
//           dark: qrColor,
//           light: bgColor
//         },
//         errorCorrectionLevel: 'H' // High error correction for logo
//       });

//       const ctx = canvas.getContext('2d');

//       // Apply dot styles
//       if (dotStyle === 'rounded' || dotStyle === 'dots') {
//         const imageData = ctx.getImageData(0, 0, size, size);
//         const data = imageData.data;
        
//         // Detect actual module size
//         let detectedModuleSize = 0;
//         outerLoop: for (let y = 0; y < size; y++) {
//           let consecutiveDark = 0;
//           for (let x = 0; x < size; x++) {
//             const idx = (y * size + x) * 4;
//             const isDark = data[idx] < 128;
            
//             if (isDark) {
//               consecutiveDark++;
//             } else if (consecutiveDark > 0) {
//               detectedModuleSize = consecutiveDark;
//               break outerLoop;
//             }
//           }
//         }
        
//         if (detectedModuleSize === 0) detectedModuleSize = 12;
        
//         // Calculate QR code dimensions
//         const moduleCount = Math.floor(size / detectedModuleSize);
        
//         // Detect corner squares (position patterns) - 7x7 modules
//         const isInCorner = (moduleX, moduleY) => {
//           if (moduleX < 7 && moduleY < 7) return true;
//           if (moduleX >= moduleCount - 7 && moduleY < 7) return true;
//           if (moduleX < 7 && moduleY >= moduleCount - 7) return true;
//           return false;
//         };
        
//         // Clear canvas
//         ctx.fillStyle = bgColor;
//         ctx.fillRect(0, 0, size, size);
        
//         // Draw modules
//         for (let moduleY = 0; moduleY < moduleCount; moduleY++) {
//           for (let moduleX = 0; moduleX < moduleCount; moduleX++) {
//             const x = moduleX * detectedModuleSize;
//             const y = moduleY * detectedModuleSize;
//             const centerX = Math.floor(x + detectedModuleSize / 2);
//             const centerY = Math.floor(y + detectedModuleSize / 2);
            
//             if (centerX >= size || centerY >= size) continue;
            
//             const pixelIndex = (centerY * size + centerX) * 4;
//             const isDark = data[pixelIndex] < 128;
            
//             if (isDark) {
//               ctx.fillStyle = qrColor;
              
//               if (dotStyle === 'rounded') {
//                 // Rounded: Keep corners square, round other dots
//                 if (isInCorner(moduleX, moduleY)) {
//                   ctx.fillRect(x, y, detectedModuleSize, detectedModuleSize);
//                 } else {
//                   ctx.beginPath();
//                   const radius = detectedModuleSize / 2.5;
//                   ctx.arc(x + detectedModuleSize/2, y + detectedModuleSize/2, radius, 0, 2 * Math.PI);
//                   ctx.fill();
//                 }
//               } else if (dotStyle === 'dots') {
//                 // Dots: Everything is rounded (like image 1)
//                 ctx.beginPath();
//                 const radius = detectedModuleSize / 2.5;
//                 ctx.arc(x + detectedModuleSize/2, y + detectedModuleSize/2, radius, 0, 2 * Math.PI);
//                 ctx.fill();
//               }
//             }
//           }
//         }
//       }

//       // If logo exists, draw it in center
//       if (logoPreview) {
//         const logoImg = new Image();
        
//         logoImg.onload = () => {
//           const logoSize = size * 0.2;
//           const x = (size - logoSize) / 2;
//           const y = (size - logoSize) / 2;
//           const padding = borderWidth;
          
//           ctx.save();
          
//           // Draw logo background
//           ctx.fillStyle = logoBgColor;
          
//           if (logoShape === 'circle') {
//             ctx.beginPath();
//             ctx.arc(size / 2, size / 2, logoSize / 2 + padding, 0, 2 * Math.PI);
//             ctx.fill();
            
//             // Clip to circle for logo
//             ctx.beginPath();
//             ctx.arc(size / 2, size / 2, logoSize / 2, 0, 2 * Math.PI);
//             ctx.clip();
//           } else if (logoShape === 'rounded') {
//             drawRoundedRect(ctx, x - padding, y - padding, logoSize + padding * 2, logoSize + padding * 2, 15);
//             ctx.fill();
            
//             // Clip to rounded rect for logo
//             drawRoundedRect(ctx, x, y, logoSize, logoSize, 10);
//             ctx.clip();
//           } else { // square
//             ctx.fillRect(x - padding, y - padding, logoSize + padding * 2, logoSize + padding * 2);
//           }
          
//           ctx.drawImage(logoImg, x, y, logoSize, logoSize);
//           ctx.restore();
          
//           setQrCode(canvas.toDataURL('image/png'));
//         };
//         logoImg.src = logoPreview;
//       } else {
//         setQrCode(canvas.toDataURL('image/png'));
//       }
//     } catch (error) {
//       console.error('Error generating QR code:', error);
//       alert('Error generating QR code. Please try again.');
//     }
//   };

//   const downloadQR = () => {
//     if (!qrCode) {
//       alert('Please generate QR code first!');
//       return;
//     }

//     const link = document.createElement('a');
//     link.href = qrCode;
//     link.download = 'custom-qrcode.png';
//     document.body.appendChild(link);
//     link.click();
//     document.body.removeChild(link);
//   };

//   const clearLogo = () => {
//     setLogo(null);
//     setLogoPreview('');
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center p-4">
//       <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-4xl w-full">
//         <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">
//           Custom QR Code Generator
//         </h1>
        
//         <div className="grid md:grid-cols-2 gap-6">
//           {/* Left Column - Input & Settings */}
//           <div className="space-y-4">
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Enter Text or URL:
//               </label>
//               <input
//                 type="text"
//                 value={text}
//                 onChange={(e) => setText(e.target.value)}
//                 placeholder="https://example.com"
//                 className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition"
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 QR Code Color:
//               </label>
//               <div className="flex gap-2 items-center">
//                 <input
//                   type="color"
//                   value={qrColor}
//                   onChange={(e) => setQrColor(e.target.value)}
//                   className="h-10 w-20 rounded cursor-pointer"
//                 />
//                 <span className="text-sm text-gray-600">{qrColor}</span>
//               </div>
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Background Color:
//               </label>
//               <div className="flex gap-2 items-center">
//                 <input
//                   type="color"
//                   value={bgColor}
//                   onChange={(e) => setBgColor(e.target.value)}
//                   className="h-10 w-20 rounded cursor-pointer"
//                 />
//                 <span className="text-sm text-gray-600">{bgColor}</span>
//               </div>
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Dot Style:
//               </label>
//               <select
//                 value={dotStyle}
//                 onChange={(e) => setDotStyle(e.target.value)}
//                 className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
//               >
//                 <option value="square">■ Square (Classic)</option>
//                 <option value="rounded">◧ Rounded (Scannable)</option>
//                 <option value="dots">● Dots (Full Round)</option>
//               </select>
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Upload Logo (Optional):
//               </label>
//               <div className="flex items-center gap-2">
//                 <input
//                   type="file"
//                   accept="image/*"
//                   onChange={handleLogoUpload}
//                   className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-purple-50 file:text-purple-700 hover:file:bg-purple-100 cursor-pointer"
//                 />
//                 {logoPreview && (
//                   <button
//                     onClick={clearLogo}
//                     className="px-3 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 text-sm"
//                   >
//                     ✕
//                   </button>
//                 )}
//               </div>
//               {logoPreview && (
//                 <div className="mt-2 flex justify-center">
//                   <img
//                     src={logoPreview}
//                     alt="Logo preview"
//                     className="w-16 h-16 object-contain border-2 border-gray-200 rounded-lg p-1"
//                   />
//                 </div>
//               )}
//             </div>

//             {logoPreview && (
//               <>
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-2">
//                     Logo Shape:
//                   </label>
//                   <select
//                     value={logoShape}
//                     onChange={(e) => setLogoShape(e.target.value)}
//                     className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
//                   >
//                     <option value="circle">● Circle</option>
//                     <option value="rounded">▢ Rounded Square</option>
//                     <option value="square">■ Square</option>
//                   </select>
//                 </div>

//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-2">
//                     Logo Background Color:
//                   </label>
//                   <div className="flex gap-2 items-center">
//                     <input
//                       type="color"
//                       value={logoBgColor}
//                       onChange={(e) => setLogoBgColor(e.target.value)}
//                       className="h-10 w-20 rounded cursor-pointer"
//                     />
//                     <span className="text-sm text-gray-600">{logoBgColor}</span>
//                   </div>
//                 </div>

//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-2">
//                     Logo Border Width: {borderWidth}px
//                   </label>
//                   <input
//                     type="range"
//                     min="0"
//                     max="20"
//                     value={borderWidth}
//                     onChange={(e) => setBorderWidth(Number(e.target.value))}
//                     className="w-full"
//                   />
//                 </div>
//               </>
//             )}

//             <button
//               onClick={generateQR}
//               className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-200 transform hover:scale-105 active:scale-95"
//             >
//               Generate QR Code
//             </button>
//           </div>

//           {/* Right Column - QR Preview */}
//           <div className="flex flex-col items-center justify-center">
//             {qrCode ? (
//               <div className="space-y-4 w-full">
//                 <div className="flex justify-center">
//                   <div className="bg-gray-100 p-4 rounded-lg shadow-lg">
//                     <img
//                       src={qrCode}
//                       alt="QR Code"
//                       className="w-80 h-80"
//                     />
//                   </div>
//                 </div>

//                 <button
//                   onClick={downloadQR}
//                   className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-200 transform hover:scale-105 active:scale-95"
//                 >
//                   Download PNG
//                 </button>
//               </div>
//             ) : (
//               <div className="text-center text-gray-400">
//                 <div className="w-80 h-80 border-4 border-dashed border-gray-300 rounded-lg flex items-center justify-center">
//                   <div>
//                     <p className="text-lg font-medium mb-2">QR Preview</p>
//                     <p className="text-sm">Generate to see preview</p>
//                   </div>
//                 </div>
//               </div>
//             )}
//           </div>
//         </div>

//         <canvas ref={canvasRef} style={{ display: 'none' }} />
//       </div>
//     </div>
//   );
// }






import { useState, useRef } from 'react';
import QRCode from 'qrcode';

export default function QRCodeGenerator() {
  const [text, setText] = useState('');
  const [logo, setLogo] = useState(null);
  const [logoPreview, setLogoPreview] = useState('');
  const [qrCode, setQrCode] = useState('');
  
  // QR Customization Options
  const [qrColor, setQrColor] = useState('#000000');
  const [bgColor, setBgColor] = useState('#FFFFFF');
  const [dotStyle, setDotStyle] = useState('square');
  const [logoShape, setLogoShape] = useState('circle');
  const [logoBgColor, setLogoBgColor] = useState('#FFFFFF');
  const [borderWidth, setBorderWidth] = useState(8);
  
  const canvasRef = useRef(null);

  const handleLogoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setLogo(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setLogoPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const drawRoundedRect = (ctx, x, y, width, height, radius) => {
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.lineTo(x + width - radius, y);
    ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
    ctx.lineTo(x + width, y + height - radius);
    ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
    ctx.lineTo(x + radius, y + height);
    ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
    ctx.lineTo(x, y + radius);
    ctx.quadraticCurveTo(x, y, x + radius, y);
    ctx.closePath();
  };

  const generateQR = async () => {
    if (!text.trim()) {
      alert('Please enter some text or URL!');
      return;
    }
    
    const canvas = canvasRef.current;
    const size = 400;
    
    try {
      // Generate QR code with custom colors
      await QRCode.toCanvas(canvas, text, {
        width: size,
        margin: 2,
        color: {
          dark: qrColor,
          light: bgColor
        },
        errorCorrectionLevel: 'H' // High error correction for logo
      });

      const ctx = canvas.getContext('2d');

      // Apply dot styles
      if (dotStyle === 'rounded' || dotStyle === 'dots') {
        const imageData = ctx.getImageData(0, 0, size, size);
        const data = imageData.data;
        
        // More reliable module detection
        let detectedModuleSize = 0;
        for (let y = Math.floor(size * 0.1); y < size * 0.2; y++) {
          let consecutiveDark = 0;
          let maxConsecutive = 0;
          
          for (let x = 0; x < size; x++) {
            const idx = (y * size + x) * 4;
            const isDark = data[idx] < 128;
            
            if (isDark) {
              consecutiveDark++;
            } else {
              if (consecutiveDark > 0) {
                maxConsecutive = Math.max(maxConsecutive, consecutiveDark);
              }
              consecutiveDark = 0;
            }
          }
          
          if (maxConsecutive > detectedModuleSize) {
            detectedModuleSize = maxConsecutive;
          }
        }
        
        if (detectedModuleSize === 0 || detectedModuleSize < 8) detectedModuleSize = 12;
        
        // Calculate QR code dimensions
        const moduleCount = Math.round(size / detectedModuleSize);
        const actualSize = moduleCount * detectedModuleSize;
        const offset = (size - actualSize) / 2;
        
        // Enhanced corner detection for position patterns
        const isInPositionPattern = (moduleX, moduleY) => {
          // Top-left corner (7x7)
          if (moduleX < 7 && moduleY < 7) return true;
          // Top-right corner (7x7)
          if (moduleX >= moduleCount - 7 && moduleY < 7) return true;
          // Bottom-left corner (7x7)
          if (moduleX < 7 && moduleY >= moduleCount - 7) return true;
          return false;
        };
        
        // Check if in timing pattern
        const isInTimingPattern = (moduleX, moduleY) => {
          return (moduleY === 6 && moduleX >= 8 && moduleX < moduleCount - 8) ||
                 (moduleX === 6 && moduleY >= 8 && moduleY < moduleCount - 8);
        };
        
        // Clear canvas
        ctx.fillStyle = bgColor;
        ctx.fillRect(0, 0, size, size);
        
        // Draw modules with proper patterns
        for (let moduleY = 0; moduleY < moduleCount; moduleY++) {
          for (let moduleX = 0; moduleX < moduleCount; moduleX++) {
            const x = offset + moduleX * detectedModuleSize;
            const y = offset + moduleY * detectedModuleSize;
            const centerX = Math.floor(x + detectedModuleSize / 2);
            const centerY = Math.floor(y + detectedModuleSize / 2);
            
            if (centerX < 0 || centerX >= size || centerY < 0 || centerY >= size) continue;
            
            const pixelIndex = (centerY * size + centerX) * 4;
            const isDark = data[pixelIndex] < 128;
            
            if (isDark) {
              ctx.fillStyle = qrColor;
              
              // Keep position patterns and timing patterns as squares
              if (isInPositionPattern(moduleX, moduleY) || isInTimingPattern(moduleX, moduleY)) {
                ctx.fillRect(x, y, detectedModuleSize, detectedModuleSize);
              } else {
                // Apply selected style to data modules
                if (dotStyle === 'rounded') {
                  // Rounded squares
                  const radius = detectedModuleSize * 0.25;
                  ctx.beginPath();
                  ctx.moveTo(x + radius, y);
                  ctx.lineTo(x + detectedModuleSize - radius, y);
                  ctx.quadraticCurveTo(x + detectedModuleSize, y, x + detectedModuleSize, y + radius);
                  ctx.lineTo(x + detectedModuleSize, y + detectedModuleSize - radius);
                  ctx.quadraticCurveTo(x + detectedModuleSize, y + detectedModuleSize, x + detectedModuleSize - radius, y + detectedModuleSize);
                  ctx.lineTo(x + radius, y + detectedModuleSize);
                  ctx.quadraticCurveTo(x, y + detectedModuleSize, x, y + detectedModuleSize - radius);
                  ctx.lineTo(x, y + radius);
                  ctx.quadraticCurveTo(x, y, x + radius, y);
                  ctx.closePath();
                  ctx.fill();
                } else if (dotStyle === 'dots') {
                  // Full circles
                  ctx.beginPath();
                  const radius = detectedModuleSize * 0.42;
                  ctx.arc(x + detectedModuleSize/2, y + detectedModuleSize/2, radius, 0, 2 * Math.PI);
                  ctx.fill();
                }
              }
            }
          }
        }
      }

      // If logo exists, draw it in center
      if (logoPreview) {
        const logoImg = new Image();
        
        logoImg.onload = () => {
          const logoSize = size * 0.2;
          const x = (size - logoSize) / 2;
          const y = (size - logoSize) / 2;
          const padding = borderWidth;
          
          ctx.save();
          
          // Draw logo background
          ctx.fillStyle = logoBgColor;
          
          if (logoShape === 'circle') {
            ctx.beginPath();
            ctx.arc(size / 2, size / 2, logoSize / 2 + padding, 0, 2 * Math.PI);
            ctx.fill();
            
            // Clip to circle for logo
            ctx.beginPath();
            ctx.arc(size / 2, size / 2, logoSize / 2, 0, 2 * Math.PI);
            ctx.clip();
          } else if (logoShape === 'rounded') {
            drawRoundedRect(ctx, x - padding, y - padding, logoSize + padding * 2, logoSize + padding * 2, 15);
            ctx.fill();
            
            // Clip to rounded rect for logo
            drawRoundedRect(ctx, x, y, logoSize, logoSize, 10);
            ctx.clip();
          } else { // square
            ctx.fillRect(x - padding, y - padding, logoSize + padding * 2, logoSize + padding * 2);
          }
          
          ctx.drawImage(logoImg, x, y, logoSize, logoSize);
          ctx.restore();
          
          setQrCode(canvas.toDataURL('image/png'));
        };
        logoImg.src = logoPreview;
      } else {
        setQrCode(canvas.toDataURL('image/png'));
      }
    } catch (error) {
      console.error('Error generating QR code:', error);
      alert('Error generating QR code. Please try again.');
    }
  };

  const downloadQR = () => {
    if (!qrCode) {
      alert('Please generate QR code first!');
      return;
    }

    const link = document.createElement('a');
    link.href = qrCode;
    link.download = 'custom-qrcode.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const clearLogo = () => {
    setLogo(null);
    setLogoPreview('');
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-purple-50 to-blue-50">
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-4xl w-full">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">
          Custom QR Code Generator
        </h1>
        
        <div className="grid md:grid-cols-2 gap-6">
          {/* Left Column - Input & Settings */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Enter Text or URL:
              </label>
              <input
                type="text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="https://example.com"
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                QR Code Color:
              </label>
              <div className="flex gap-2 items-center">
                <input
                  type="color"
                  value={qrColor}
                  onChange={(e) => setQrColor(e.target.value)}
                  className="h-10 w-20 rounded cursor-pointer"
                />
                <span className="text-sm text-gray-600">{qrColor}</span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Background Color:
              </label>
              <div className="flex gap-2 items-center">
                <input
                  type="color"
                  value={bgColor}
                  onChange={(e) => setBgColor(e.target.value)}
                  className="h-10 w-20 rounded cursor-pointer"
                />
                <span className="text-sm text-gray-600">{bgColor}</span>
              </div>
            </div>

            {/* <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Dot Style:
              </label>
              <select
                value={dotStyle}
                onChange={(e) => setDotStyle(e.target.value)}
                className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
              >
                <option value="square">■ Square (Classic)</option>
                <option value="rounded">◧ Rounded (Scannable)</option>
                <option value="dots">● Dots (Full Round)</option>
              </select>
            </div> */}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Upload Logo (Optional):
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleLogoUpload}
                  className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-purple-50 file:text-purple-700 hover:file:bg-purple-100 cursor-pointer"
                />
                {logoPreview && (
                  <button
                    onClick={clearLogo}
                    className="px-3 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 text-sm"
                  >
                    ✕
                  </button>
                )}
              </div>
              {logoPreview && (
                <div className="mt-2 flex justify-center">
                  <img
                    src={logoPreview}
                    alt="Logo preview"
                    className="w-16 h-16 object-contain border-2 border-gray-200 rounded-lg p-1"
                  />
                </div>
              )}
            </div>

            {logoPreview && (
              <>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Logo Shape:
                  </label>
                  <select
                    value={logoShape}
                    onChange={(e) => setLogoShape(e.target.value)}
                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                  >
                    <option value="circle">● Circle</option>
                    <option value="rounded">▢ Rounded Square</option>
                    <option value="square">■ Square</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Logo Background Color:
                  </label>
                  <div className="flex gap-2 items-center">
                    <input
                      type="color"
                      value={logoBgColor}
                      onChange={(e) => setLogoBgColor(e.target.value)}
                      className="h-10 w-20 rounded cursor-pointer"
                    />
                    <span className="text-sm text-gray-600">{logoBgColor}</span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Logo Border Width: {borderWidth}px
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="20"
                    value={borderWidth}
                    onChange={(e) => setBorderWidth(Number(e.target.value))}
                    className="w-full"
                  />
                </div>
              </>
            )}

            <button
              onClick={generateQR}
              className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-200 transform hover:scale-105 active:scale-95"
            >
              Generate QR Code
            </button>
          </div>

          {/* Right Column - QR Preview */}
          <div className="flex flex-col items-center justify-center">
            {qrCode ? (
              <div className="space-y-4 w-full">
                <div className="flex justify-center">
                  <div className="bg-gray-100 p-4 rounded-lg shadow-lg">
                    <img
                      src={qrCode}
                      alt="QR Code"
                      className="w-80 h-80"
                    />
                  </div>
                </div>

                <button
                  onClick={downloadQR}
                  className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-200 transform hover:scale-105 active:scale-95"
                >
                  Download PNG
                </button>
              </div>
            ) : (
              <div className="text-center text-gray-400">
                <div className="w-80 h-80 border-4 border-dashed border-gray-300 rounded-lg flex items-center justify-center">
                  <div>
                    <p className="text-lg font-medium mb-2">QR Preview</p>
                    <p className="text-sm">Generate to see preview</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        <canvas ref={canvasRef} style={{ display: 'none' }} />
      </div>
    </div>
  );
}