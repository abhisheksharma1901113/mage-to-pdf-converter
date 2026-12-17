async function imagesToPDF(){

    const files = document.getElementById("imageInput").files;

    if(files.length===0){
        alert("Please select image(s).");
        return;
    }

    const { jsPDF } = window.jspdf;

    const pdf = new jsPDF();

    for(let i=0;i<files.length;i++){

        const img = new Image();

        img.src = URL.createObjectURL(files[i]);

        await new Promise((resolve,reject)=>{

            img.onload = resolve;

            img.onerror = reject;

        });

        if(i>0){
            pdf.addPage();
        }

        const pageWidth = pdf.internal.pageSize.getWidth();
        const pageHeight = pdf.internal.pageSize.getHeight();

        const type = files[i].type.includes("png") ? "PNG" : "JPEG";

        pdf.addImage(img,type,0,0,pageWidth,pageHeight);

    }

    const blob = pdf.output("blob");

    const url = URL.createObjectURL(blob);

    document.getElementById("result").innerHTML=`

        <h2>Conversion Complete ✅</h2>

        <a href="${url}" download="Images.pdf">

            <button>Download PDF</button>

        </a>

    `;
}