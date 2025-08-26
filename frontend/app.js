document.addEventListener('DOMContentLoaded', function() {
  const resultDiv = document.createElement('div');
  resultDiv.id = 'result';
  document.body.appendChild(resultDiv);

  fetch('../ini.php')
    .then(response => response.text())
    .then(data => {
      let parsed;
      try {
        parsed = JSON.parse(data);
      } catch (e) {
        parsed = null;
      }
      let rendered = false;
      if (parsed && parsed.playlists && parsed.playlists.items && parsed.playlists.items.length > 0) {
        // Renderizar los nombres de las playlists
        const list = document.createElement('ul');
        parsed.playlists.items.forEach(item => {
          const li = document.createElement('li');
          li.textContent = item.name;
          list.appendChild(li);
        });
        resultDiv.innerHTML = '<h2>Playlists destacadas:</h2>';
        resultDiv.appendChild(list);
        rendered = true;
      }
        if (parsed && parsed.playlists && parsed.playlists.items && parsed.playlists.items.length > 0) {
          // Renderizar los nombres y las imágenes de las playlists
          const list = document.createElement('ul');
          parsed.playlists.items.forEach(item => {
            const li = document.createElement('li');
            li.style.display = 'flex';
            li.style.alignItems = 'center';
            li.style.gap = '10px';
            let img = '';
            if (item.images && item.images.length > 0) {
              img = `<img src="${item.images[0].url}" alt="${item.name}" style="width:48px;height:48px;border-radius:8px;object-fit:cover;">`;
            }
            li.innerHTML = `${img}<span>${item.name}</span>`;
            list.appendChild(li);
          });
          resultDiv.innerHTML = '<h2>Playlists destacadas:</h2>';
          resultDiv.appendChild(list);
          rendered = true;
        }
        if (parsed && parsed.albums && parsed.albums.items && parsed.albums.items.length > 0) {
          // Renderizar los nombres y las imágenes de los álbumes
          const list = document.createElement('ul');
          parsed.albums.items.forEach(item => {
            const li = document.createElement('li');
            li.style.display = 'flex';
            if (item.artists && item.artists.length > 0) {
                item.artists.forEach(artist => {
                    li.innerHTML = `<span>${artist.name}</span>`;
                });
            }
            li.style.alignItems = 'center';
            li.style.gap = '10px';
            let img = '';
            if (item.images && item.images.length > 0) {
              img = `<img src="${item.images[0].url}" alt="${item.name}" style="width:48px;height:48px;border-radius:8px;object-fit:cover;">`;
            }
            li.innerHTML = `${img}<span>${item.name}</span><span>${item.artists[0].name}</span>`;
            list.appendChild(li);
          });
          resultDiv.innerHTML += '<h2>Álbumes nuevos:</h2>';
          resultDiv.appendChild(list);
          rendered = true;
        }
      parsed.albums.items.forEach(item => {
  // Acceder a la primera imagen
  const imageUrl = item.images && item.images.length > 0 ? item.images[0].url : null;
  // Puedes usar imageUrl para mostrar la imagen en un <img>
});
      if (parsed && parsed.artists && parsed.artists.items && parsed.artists.items.length > 0) {
        // Renderizar los nombres de los artistas
        const list = document.createElement('ul');
        parsed.artists.items.forEach(item => {
            console.log(item.images[0]);  
            const li = document.createElement('li');
            li.textContent = item.name;
            list.appendChild(li);
        });
        resultDiv.innerHTML += '<h2>Artistas:</h2>';
        resultDiv.appendChild(list);
        rendered = true;
      }
        if (parsed && parsed.artists && parsed.artists.items && parsed.artists.items.length > 0) {
          // Renderizar los nombres y las imágenes de los artistas
          const list = document.createElement('ul');
          parsed.artists.items.forEach(item => {
            const li = document.createElement('li');
            li.style.display = 'flex';
            li.style.alignItems = 'center';
            li.style.gap = '10px';
            let img = '';
            if (item.images && item.images.length > 0) {
              img = `<img src="${item.images[0].url}" alt="${item.name}" style="width:48px;height:48px;border-radius:50%;object-fit:cover;">`;
            }
            // Mostrar el nombre del artista
            li.innerHTML = `${img}<span style="font-weight:bold;">${item.name}</span>`;
            list.appendChild(li);
          });
          resultDiv.innerHTML += '<h2>Artistas:</h2>';
          resultDiv.appendChild(list);
          rendered = true;
        }
      if (!rendered && parsed && parsed.error) {
        resultDiv.innerHTML = `<span style='color:red;'>Error: ${parsed.error.message || JSON.stringify(parsed.error)}</span>`;
      } else if (!rendered && data.trim() === '') {
        resultDiv.innerHTML = '<span style="color:orange;">La respuesta está vacía.</span>';
      } else if (!rendered) {
        // Intentar mostrar la respuesta como JSON bonito si es posible
        let pretty;
        try {
          pretty = JSON.stringify(JSON.parse(data), null, 2);
        } catch (e) {
          pretty = data;
        }
        resultDiv.innerHTML = `
          <div class="card fade-in">
            <h2>Respuesta del backend:</h2>
            <div class="json-box">
              <pre>${pretty}</pre>
            </div>
          </div>
        `;
      }
    })
    .catch(error => {
      resultDiv.innerHTML = `<span style='color:red;'>Error: ${error}</span>`;
    });
});
