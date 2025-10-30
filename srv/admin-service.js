const cds = require('@sap/cds');

module.exports = cds.service.impl(async function () {
  const { Books } = this.entities;

  this.after('READ', Books, data => {
    console.log('Admin viewed books');
  });

  this.before('UPDATE', Books, req => {
    console.log('Admin updating book:', req.data);
  });
});
