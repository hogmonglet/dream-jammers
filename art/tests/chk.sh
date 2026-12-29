node -e "
const s=require('fs').readFileSync('$1','utf8');const i=s.lastIndexOf('<script>');const j=s.lastIndexOf('</script>');require('fs').writeFileSync('$2',s.slice(i+8,j));" && node --check $2 && echo SYNTAX_OK
