// Ponte de aviso de abertura: notifica o dono (ntfy) e abre o visualizador com o mesmo fragmento.
// O fragmento (#...) é a chave do link e nunca sai do navegador: só o rótulo e o tópico (na query) são usados aqui.
(function () {
  var q = new URLSearchParams(location.search);
  var topico = q.get('t') || '';
  var rotulo = (q.get('r') || 'link').slice(0, 60);
  var destino = '/v1/' + location.hash;
  var ir = function () { location.replace(destino); };
  if (!/^[A-Za-z0-9_-]{8,64}$/.test(topico) || !location.hash) { ir(); return; }
  var ua = navigator.userAgent;
  var aparelho = /Android/i.test(ua) ? 'Android' : /iPhone|iPad/i.test(ua) ? 'iPhone/iPad' : /Windows/i.test(ua) ? 'Windows' : /Mac OS/i.test(ua) ? 'Mac' : 'outro';
  var corpo = 'Abriram o link: ' + rotulo + ' (' + aparelho + ', ' + new Date().toLocaleString('pt-BR') + ')';
  var feito = false;
  var fim = function () { if (!feito) { feito = true; ir(); } };
  try {
    fetch('https://ntfy.sh/' + topico, { method: 'POST', body: corpo, keepalive: true, headers: { 'Title': 'EIDOLON', 'Tags': 'eyes' } }).then(fim, fim);
  } catch (e) { fim(); }
  setTimeout(fim, 1200);
})();
