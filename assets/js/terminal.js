/* Field Notes terminal — the signature interaction.
   Commands: help · ls · cat <id> · whoami
   The posts map is the single source of truth for the terminal; if you add a
   post, add it here (and to the index list on the home page). */
(function () {
  var out = document.getElementById('term-out'),
      form = document.getElementById('term-form'),
      input = document.getElementById('term-input');
  if (!out || !form || !input) return;

  var posts = {
    '01': {
      title: 'Building a Slack Idea Agent with n8n and Claude',
      url: '/posts/n8n-slack-idea-agent/',
      tag: 'ai',
      date: 'Jan 27, 2025',
      desc: 'A stateful conversation loop that interviews stakeholders, narrows focus through AI-generated questions, and persists insights to Notion.'
    }
  };

  function esc(s) { var d = document.createElement('div'); d.textContent = s; return d.innerHTML; }

  function print(cmd, resHTML) {
    var span = document.createElement('span');
    span.innerHTML = '<span class="prompt">$</span> <span class="cmd">' + esc(cmd) +
      '</span><span class="res">' + resHTML + '</span>';
    out.appendChild(span);
    out.scrollTop = out.scrollHeight;
  }

  /* Accept "01", "1", or "001" for a post id. */
  function findPost(id) {
    if (!id) return null;
    if (posts[id]) return posts[id];
    var n = parseInt(id, 10);
    if (!isNaN(n) && String(n) === id.replace(/^0+/, '') ) {
      var padded = ('0' + n).slice(-2);
      if (posts[padded]) return posts[padded];
    }
    return null;
  }

  function run(cmd) {
    cmd = cmd.trim();
    if (!cmd) return;
    var parts = cmd.split(/\s+/), c = parts[0].toLowerCase();
    if (c === 'help' || c === '--help') {
      print(cmd, 'Available commands:\n  ls        list all posts\n  cat <id>  open a post (e.g. cat 01)\n  whoami    who writes this\n  help      show this again');
    } else if (c === 'ls') {
      var ids = Object.keys(posts);
      var lines = ids.map(function (k) {
        var p = posts[k];
        return '<span class="hit">' + k + '</span>  [' + p.tag + ']  ' + p.date +
          '  <a href="' + p.url + '">' + esc(p.title) + '</a>';
      });
      print(cmd, lines.join('\n') + '\n\n' + ids.length + ' article' +
        (ids.length === 1 ? '' : 's') + '. Type <span class="hit">cat 01</span> to open it.');
    } else if (c === 'cat') {
      var p = findPost(parts[1]);
      if (p) {
        print(cmd, '<span class="hit">' + esc(p.title) + '</span>\n[' + p.tag + '] \u00b7 ' +
          p.date + '\n' + esc(p.desc) + '\n\u2192 <a href="' + p.url +
          '">open full article</a>');
      } else {
        print(cmd, 'cat: ' + (parts[1] ? '"' + esc(parts[1]) + '"' : '') +
          ' no such post. Try <span class="hit">ls</span>.');
      }
    } else if (c === 'whoami') {
      print(cmd, 'Chad Bartels \u2014 VP of Engineering, AI tinkerer, and chronic automator.\nWriting about the things I\'m building and learning.');
    } else {
      print(cmd, 'command not found: ' + esc(c) + '. Type <span class="hit">help</span>.');
    }
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    run(input.value);
    input.value = '';
    input.focus();
  });

  var hints = document.querySelectorAll('.term-hint button');
  for (var i = 0; i < hints.length; i++) {
    (function (b) {
      b.addEventListener('click', function () { run(b.getAttribute('data-cmd')); input.focus(); });
    })(hints[i]);
  }
})();