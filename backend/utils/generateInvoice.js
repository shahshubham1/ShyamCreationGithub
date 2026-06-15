const PDFDocument =
require("pdfkit");

const generateInvoice =
(order,res)=>{

const doc =
new PDFDocument();

res.setHeader(
"Content-Type",
"application/pdf"
);

res.setHeader(
"Content-Disposition",
`attachment; filename=invoice-${order._id}.pdf`
);

doc.pipe(res);

doc.fontSize(22)
.text(
"Shyam Creation",
{
align:"center"
}
);

doc.moveDown();

doc.fontSize(14)
.text(
`Order ID: ${order._id}`
);

doc.text(
`Date: ${new Date(
order.createdAt
).toLocaleDateString()}`
);

doc.moveDown();

doc.text(
`Customer: ${order.user}`
);

doc.moveDown();

doc.text(
"Products"
);

doc.moveDown();

order.items.forEach(item=>{

doc.text(

`${item.product}
 x ${item.quantity}
 = ₹${item.price}`

);

});

doc.moveDown();

doc.text(
`Total: ₹${order.total}`
);

doc.end();

};

module.exports =
generateInvoice;