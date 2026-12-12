       

        /**
         * =====================================================================
         * 0. CONEXIÓN CON SUPABASE  (EDITABLE — ES LO ÚNICO QUE TENÉS QUE COMPLETAR)
         * =====================================================================
         * Dónde conseguir estos dos datos en Supabase:
         *   Project Settings (engranaje) > API
         *     - "Project URL"            -> pegala en  url
         *     - "anon public" (o "Publishable key") -> pegala en  anonKey
         *
         * IMPORTANTE:
         *   - Usá SOLO la clave pública (anon / publishable). Es segura en una
         *     página web porque la protección real está en las políticas RLS.
         *   - NUNCA pegues acá la clave "service_role" ni la "secret".
         *     (Si lo hacés por error, la tienda la rechaza y no arranca la conexión.)
         *   - Si dejás estos campos vacíos, la tienda sigue funcionando con el
         *     catálogo de respaldo que está más abajo (PRODUCTOS_RESPALDO).
         */
        const SUPABASE_CONFIG = {
            url: "https://fiszgdmasvmpkbrhgleki.supabase.co",        // <<< PEGÁ ACÁ la URL del proyecto. Ejemplo: "https://abcdefghijk.supabase.co"
            anonKey: "sb_publishable_H-yW52ZFqLEsGepCA_kJCg_vmsEJcHG",    // <<< PEGÁ ACÁ la clave PÚBLICA (anon / publishable)
            bucket: "productos",   // Nombre del bucket de Storage donde están las fotos (público)
            tabla: "productos"     // Nombre de la tabla de productos (la crea supabase_1_estructura.sql)
        };


        /**
         * =====================================================================
         * 1. CONFIGURACIÓN GENERAL DE LA TIENDA (EDITABLE)
         * =====================================================================
         */
        const CONFIG_TIENDA = {
            nombre: "Don Carlos Perfumería",
            whatsappNumero: "5493482679122",
            montoEnvioGratis: 80000,
            moneda: "$"
        };

        /**
         * =====================================================================
         * 2. CATÁLOGO DE RESPALDO
         * =====================================================================
         * Es la copia de seguridad de los 15 perfumes. Se usa SOLO si Supabase
         * no está configurado o no responde. El catálogo real vive en la tabla
         * "productos" de Supabase y se administra desde el panel (index.html#admin).
         * En "imagen" va el nombre del archivo (la tienda arma la dirección sola):
         *   - con Supabase: foto del bucket "productos"
         *   - sin Supabase: foto de la carpeta imagenes/
         * Categorías permitidas: 'Masculino', 'Nicho y Exclusivos', 'Sets y Regalos'
         */
        const PRODUCTOS_RESPALDO = [
            {
                id: 1,
                linea: "Rasasi · 100 ml",
                nombre: "Hawas For Him Viper",
                volumen: "100 ml",
                categoria: "Masculino",
                precio: 50000,
                precioAnterior: null,
                badge: "Eau de Parfum",
                rating: 4.9,
                imagen: "hawas-for-him-viper.png",
                colores: {
                    frascoTop: "#D9C38E",
                    frascoBot: "#9E844A",
                    tapa: "#D4AF37",
                    cajaTop: "#C6B07B",
                    cajaBot: "#8E7540",
                    texto: "#1E1A12",
                    acento: "#F5E6BE",
                    subtitulo: "VIPER",
                    escama: true
                },
                descripcion: "Hawas For Him Viper (Eau de Parfum, 100 ml). Frasco dorado texturizado con tapa entrelazada y estuche con diseño de serpiente en tono arena y dorado.",
                notas: {
                    salida: "Cítricos frescos y especias luminosas",
                    corazon: "Acordes aromáticos y maderas nobles",
                    fondo: "Ámbar cálido, almizcle y maderas secas"
                }
            },
            {
                id: 2,
                linea: "Rasasi · 100 ml",
                nombre: "Hawas For Him Tropical",
                volumen: "100 ml",
                categoria: "Masculino",
                precio: 50000,
                precioAnterior: null,
                badge: "Eau de Parfum",
                rating: 4.8,
                imagen: "hawas-for-him-tropical.png",
                colores: {
                    frascoTop: "#9EE88F",
                    frascoBot: "#45B649",
                    tapa: "#E2E8F0",
                    cajaTop: "#38B000",
                    cajaBot: "#1B7A2B",
                    texto: "#FFFFFF",
                    acento: "#D8F3DC",
                    subtitulo: "TROPICAL",
                    escama: false
                },
                descripcion: "Hawas For Him Tropical (Eau de Parfum, 100 ml). Botella verde translúcida con tapa clara texturizada acompañada de su caja verde metálica.",
                notas: {
                    salida: "Acordes tropicales frescos y verdes",
                    corazon: "Notas frutales vibrantes y aromáticas",
                    fondo: "Maderas suaves y fondo limpio"
                }
            },
            {
                id: 3,
                linea: "Rasasi · For Him",
                nombre: "Hawas For Him",
                volumen: "100 ml",
                categoria: "Nicho y Exclusivos",
                precio: 50000,
                precioAnterior: null,
                badge: "For Him",
                rating: 5.0,
                imagen: "hawas-for-him.png",
                colores: {
                    frascoTop: "#7E5BEF",
                    frascoBot: "#4C2889",
                    tapa: "#475569",
                    cajaTop: "#1E293B",
                    cajaBot: "#090D16",
                    texto: "#FFFFFF",
                    acento: "#C4B5FD",
                    subtitulo: "FOR HIM",
                    escama: false
                },
                descripcion: "Hawas For Him. Frasco de vidrio violeta intenso con tapa gris oscuro entrelazada y estuche negro mate.",
                notas: {
                    salida: "Bergamota, manzana fresca y limón",
                    corazon: "Ciruela, flor de azahar y notas acuáticas",
                    fondo: "Ámbar gris, almizcle y madera a la deriva"
                }
            },
            {
                id: 4,
                linea: "Rasasi · For Him",
                nombre: "Hawas For Him Fire",
                volumen: "100 ml",
                categoria: "Nicho y Exclusivos",
                precio: 50000,
                precioAnterior: null,
                badge: "Fire",
                rating: 4.9,
                imagen: "hawas-for-him-fire.png",
                colores: {
                    frascoTop: "#991B1B",
                    frascoBot: "#1A0505",
                    tapa: "#18181B",
                    cajaTop: "#18181B",
                    cajaBot: "#09090B",
                    texto: "#FFFFFF",
                    acento: "#FCA5A5",
                    subtitulo: "FIRE",
                    escama: false
                },
                descripcion: "Hawas For Him Fire. Botella en degradé rojo carmesí profundo hacia negro con tapa negra texturizada y caja negra.",
                notas: {
                    salida: "Especias encendidas y cítricos intensos",
                    corazon: "Acordes cálidos y resinosos",
                    fondo: "Ámbar profundo, maderas oscuras y almizcle"
                }
            },
            {
                id: 5,
                linea: "Rasasi · 100 ml",
                nombre: "Hawas For Him Malibu",
                volumen: "100 ml",
                categoria: "Masculino",
                precio: 50000,
                precioAnterior: null,
                badge: "Eau de Parfum",
                rating: 4.9,
                imagen: "hawas-for-him-malibu.png",
                colores: {
                    frascoTop: "#0F172A",
                    frascoBot: "#38BDF8",
                    tapa: "#0F172A",
                    cajaTop: "#0E7490",
                    cajaBot: "#155E75",
                    texto: "#FFFFFF",
                    acento: "#BAE6FD",
                    subtitulo: "MALIBU",
                    escama: false
                },
                descripcion: "Hawas For Him Malibu (Eau de Parfum, 100 ml). Frasco en degradé azul celeste y negro con tapa negra y caja azul verdoso satinado.",
                notas: {
                    salida: "Brisa marina, cítricos y notas frescas",
                    corazon: "Acordes aromáticos y costeros",
                    fondo: "Maderas claras y almizcle suave"
                }
            },
            {
                id: 6,
                linea: "Rasasi · For Him",
                nombre: "Hawas For Him Kobra",
                volumen: "100 ml",
                categoria: "Nicho y Exclusivos",
                precio: 50000,
                precioAnterior: null,
                badge: "Kobra",
                rating: 4.9,
                imagen: "hawas-for-him-kobra.png",
                colores: {
                    frascoTop: "#1E293B",
                    frascoBot: "#020617",
                    tapa: "#0F172A",
                    cajaTop: "#111827",
                    cajaBot: "#030712",
                    texto: "#FFFFFF",
                    acento: "#E2E8F0",
                    subtitulo: "KOBRA",
                    escama: false
                },
                descripcion: "Hawas For Him Kobra. Botella negro brillante con tapa negra texturizada y estuche negro Rasasi.",
                notas: {
                    salida: "Notas especiadas oscuras y frescas",
                    corazon: "Aromáticos intensos y maderas",
                    fondo: "Cuero, ámbar y maderas profundas"
                }
            },
            {
                id: 7,
                linea: "Rasasi · For Him",
                nombre: "Hawas For Him Atlantis",
                volumen: "100 ml",
                categoria: "Sets y Regalos",
                precio: 50000,
                precioAnterior: null,
                badge: "Atlantis",
                rating: 5.0,
                imagen: "hawas-for-him-atlantis.png",
                colores: {
                    frascoTop: "#0284C7",
                    frascoBot: "#0369A1",
                    tapa: "#CBD5E1",
                    cajaTop: "#0369A1",
                    cajaBot: "#075985",
                    texto: "#FFFFFF",
                    acento: "#7DD3FC",
                    subtitulo: "ATLANTIS",
                    escama: false
                },
                descripcion: "Hawas For Him Atlantis. Frasco azul océano con tapa plateada/gris texturizada y caja azul metálica.",
                notas: {
                    salida: "Notas acuáticas oceánicas y cítricos",
                    corazon: "Acordes aromáticos y herbales",
                    fondo: "Ámbar marino, maderas y almizcle"
                }
            },
            {
                id: 8,
                linea: "Armaf · 100 ml",
                nombre: "Armaf Odyssey Artisto",
                volumen: "100 ml",
                categoria: "Masculino",
                precio: 55000,
                precioAnterior: null,
                badge: "The Red Edition",
                rating: 5.0,
                imagen: "armaf-odyssey-artisto.png",
                colores: { frascoTop: "#DC2626", frascoBot: "#991B1B", tapa: "#B91C1C", cajaTop: "#B91C1C", cajaBot: "#7F1D1D", texto: "#FFFFFF", acento: "#FCA5A5", subtitulo: "ARTISTO", escama: false },
                descripcion: "Armaf Odyssey Artisto - The Red Edition (100 ml). Frasco con funda roja cosida con correa y tapa roja, y estuche en degradé de rojos y negro.",
                notas: { salida: "Frescura vibrante", corazon: "Acordes aromáticos", fondo: "Maderas y almizcle" }
            },
            {
                id: 9,
                linea: "Armaf · 100 ml",
                nombre: "Armaf Odyssey Limoni",
                volumen: "100 ml",
                categoria: "Masculino",
                precio: 55000,
                precioAnterior: null,
                badge: "Fresh Edition",
                rating: 5.0,
                imagen: "armaf-odyssey-limoni.png",
                colores: { frascoTop: "#FACC15", frascoBot: "#EAB308", tapa: "#FACC15", cajaTop: "#FACC15", cajaBot: "#EAB308", texto: "#1E1A12", acento: "#65A30D", subtitulo: "LIMONI", escama: false },
                descripcion: "Armaf Odyssey Limoni - Fresh Edition (Eau de Parfum, 100 ml). Frasco amarillo con funda verde estampada de hojas y estuche amarillo.",
                notas: { salida: "Cítricos frescos", corazon: "Acordes verdes y herbales", fondo: "Maderas suaves y almizcle" }
            },
            {
                id: 10,
                linea: "Afnan · 100 ml",
                nombre: "Afnan 9 AM Dive",
                volumen: "100 ml",
                categoria: "Masculino",
                precio: 50000,
                precioAnterior: null,
                badge: "Eau de Parfum",
                rating: 5.0,
                imagen: "afnan-9-am-dive.png",
                colores: { frascoTop: "#38BDF8", frascoBot: "#1E3A8A", tapa: "#CBD5E1", cajaTop: "#38BDF8", cajaBot: "#0284C7", texto: "#FFFFFF", acento: "#BAE6FD", subtitulo: "DIVE", escama: false },
                descripcion: "Afnan 9 AM Dive (Eau de Parfum, 100 ml). Frasco rectangular azul con tapa esférica plateada, presentado en estuche celeste con interior azul océano.",
                notas: { salida: "Frescura acuática", corazon: "Acordes marinos y aromáticos", fondo: "Maderas y almizcle" }
            },
            {
                id: 11,
                linea: "Armaf · 100 ml",
                nombre: "Armaf Odyssey Bahamas",
                volumen: "100 ml",
                categoria: "Masculino",
                precio: 50000,
                precioAnterior: null,
                badge: "Tropical Collection",
                rating: 5.0,
                imagen: "armaf-odyssey-bahamas.png",
                colores: { frascoTop: "#FACC15", frascoBot: "#EC4899", tapa: "#0F172A", cajaTop: "#1E293B", cajaBot: "#0F172A", texto: "#FFFFFF", acento: "#FDE047", subtitulo: "BAHAMAS", escama: false },
                descripcion: "Armaf Odyssey Bahamas - Tropical Collection (Eau de Parfum, 100 ml). Frasco con funda estampada de bananas multicolor y tapa negra, en estuche negro con detalles tropicales.",
                notas: { salida: "Frutas tropicales", corazon: "Acordes frescos y florales", fondo: "Maderas suaves y almizcle" }
            },
            {
                id: 12,
                linea: "Afnan · 100 ml",
                nombre: "Afnan 9 PM Rebel",
                volumen: "100 ml",
                categoria: "Masculino",
                precio: 50000,
                precioAnterior: null,
                badge: "Eau de Parfum",
                rating: 5.0,
                imagen: "afnan-9-pm-rebel.png",
                colores: { frascoTop: "#475569", frascoBot: "#1E1B4B", tapa: "#0F172A", cajaTop: "#7C3AED", cajaBot: "#BE185D", texto: "#FFFFFF", acento: "#F9A8D4", subtitulo: "REBEL", escama: false },
                descripcion: "Afnan 9 PM Rebel (Eau de Parfum, 100 ml). Frasco rectangular oscuro con tapa esférica negra, presentado en estuche con interior de colores vibrantes.",
                notas: { salida: "Notas intensas y especiadas", corazon: "Acordes cálidos", fondo: "Ámbar, vainilla y maderas" }
            },
            {
                id: 13,
                linea: "Armaf · 100 ml",
                nombre: "Armaf Club de Nuit Intense Man",
                volumen: "100 ml",
                categoria: "Masculino",
                precio: 60000,
                precioAnterior: null,
                badge: "Eau de Toilette",
                rating: 5.0,
                imagen: "armaf-club-de-nuit-intense-man.png",
                colores: { frascoTop: "#1E293B", frascoBot: "#0F172A", tapa: "#0F172A", cajaTop: "#1E293B", cajaBot: "#0F172A", texto: "#FFFFFF", acento: "#CBD5E1", subtitulo: "INTENSE MAN", escama: false },
                descripcion: "Armaf Club de Nuit Intense Man (Eau de Toilette, 100 ml). Frasco negro brillante con tapa cuadrada y medalla colgante con cristal, en estuche negro.",
                notas: { salida: "Cítricos intensos", corazon: "Acordes especiados y aromáticos", fondo: "Maderas y almizcle" }
            },
            {
                id: 14,
                linea: "Xerjoff · 100 ml",
                nombre: "Xerjoff Erba Pura",
                volumen: "100 ml",
                categoria: "Nicho y Exclusivos",
                precio: 65000,
                precioAnterior: null,
                badge: "Eau de Parfum",
                rating: 5.0,
                imagen: "xerjoff-erba-pura.png",
                colores: { frascoTop: "#0EA5E9", frascoBot: "#0369A1", tapa: "#D4AF37", cajaTop: "#0EA5E9", cajaBot: "#0369A1", texto: "#FFFFFF", acento: "#FDE68A", subtitulo: "ERBA PURA", escama: false },
                descripcion: "Xerjoff Erba Pura (Eau de Parfum, 100 ml). Frasco turquesa facetado con tapa dorada y placa con la X, en estuche turquesa con el logo de la marca.",
                notas: { salida: "Frutas jugosas y cítricos", corazon: "Acordes dulces y frescos", fondo: "Ámbar, vainilla y almizcle" }
            },
            {
                id: 15,
                linea: "Xerjoff · 100 ml",
                nombre: "Xerjoff Naxos",
                volumen: "100 ml",
                categoria: "Nicho y Exclusivos",
                precio: 65000,
                precioAnterior: null,
                badge: "Eau de Parfum",
                rating: 5.0,
                imagen: "xerjoff-naxos.png",
                colores: { frascoTop: "#FDE68A", frascoBot: "#EAB308", tapa: "#D4AF37", cajaTop: "#F8FAFC", cajaBot: "#E2E8F0", texto: "#0F172A", acento: "#B45309", subtitulo: "NAXOS", escama: false },
                descripcion: "Xerjoff Naxos (100 ml). Frasco facetado en tono dorado con tapa dorada y placa con la X, presentado en estuche de lujo violeta con interior blanco y caja exterior con los colores de Italia.",
                notas: { salida: "Cítricos luminosos", corazon: "Acordes dulces y especiados", fondo: "Maderas, vainilla y almizcle" }
            }
        ];

        /**
         * =====================================================================
         * CONEXIÓN CON SUPABASE Y CARGA DEL CATÁLOGO
         * =====================================================================
         * La tienda trabaja siempre con la lista global "productos".
         *  - Con Supabase configurado: se carga desde la tabla "productos".
         *  - Sin configurar (o si Supabase no responde): se usa PRODUCTOS_RESPALDO.
         */
        let supabaseCliente = null;
        let origenCatalogo = 'local';
        let productos = [];

        const COLORES_POR_DEFECTO = {
            frascoTop: "#38BDF8", frascoBot: "#0284C7", tapa: "#0F172A",
            cajaTop: "#1E293B", cajaBot: "#0F172A", texto: "#FFFFFF",
            acento: "#38BDF8", subtitulo: "", escama: false
        };

        function supabaseConfigurado() {
            return typeof SUPABASE_CONFIG.url === 'string' && /^https:\/\//i.test(SUPABASE_CONFIG.url.trim()) &&
                   typeof SUPABASE_CONFIG.anonKey === 'string' && SUPABASE_CONFIG.anonKey.trim().length > 20;
        }

        // Rechaza claves secretas por seguridad (service_role / secret).
        function claveSupabaseEsPublica(clave) {
            const c = String(clave).trim();
            if (/^sb_secret_/i.test(c)) return false;
            const partes = c.split('.');
            if (partes.length === 3) {
                try {
                    const json = JSON.parse(atob(partes[1].replace(/-/g, '+').replace(/_/g, '/')));
                    if (json && json.role === 'service_role') return false;
                } catch (e) { /* no es un JWT legible: se acepta */ }
            }
            return true;
        }

        function urlBaseSupabase() {
            return SUPABASE_CONFIG.url.trim().replace(/\/+$/, '');
        }

        function iniciarSupabase() {
            if (!supabaseConfigurado()) return null;
            if (!claveSupabaseEsPublica(SUPABASE_CONFIG.anonKey)) {
                console.error('[Tienda] La clave pegada en SUPABASE_CONFIG.anonKey es SECRETA (service_role/secret). Usá únicamente la clave pública anon/publishable. La conexión con Supabase se desactivó.');
                return null;
            }
            if (!window.supabase || typeof window.supabase.createClient !== 'function') {
                console.error('[Tienda] No se cargó la librería de Supabase (supabase-js). Revisá la conexión a Internet y el <script> de index.html.');
                return null;
            }
            supabaseCliente = window.supabase.createClient(urlBaseSupabase(), SUPABASE_CONFIG.anonKey.trim(), {
                auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: false }
            });
            return supabaseCliente;
        }

        // Convierte lo guardado en "imagen" en una dirección usable:
        //  - URL completa (http/https/data)  -> se usa tal cual
        //  - solo nombre de archivo          -> Storage si hay Supabase; si no, carpeta imagenes/
        function resolverImagen(valor) {
            const v = (valor || '').toString().trim();
            if (!v) return '';
            if (/^(https?:|data:)/i.test(v)) return v;
            const archivo = v.split('/').map(encodeURIComponent).join('/');
            if (supabaseConfigurado()) {
                return urlBaseSupabase() + '/storage/v1/object/public/' + encodeURIComponent(SUPABASE_CONFIG.bucket) + '/' + archivo;
            }
            return 'imagenes/' + archivo;
        }

        function normalizarProducto(p) {
            const notas = p.notas || {};
            const rating = Number(p.rating);
            const anterior = (p.precioAnterior === null || p.precioAnterior === undefined || p.precioAnterior === '') ? null : Number(p.precioAnterior);
            return {
                id: Number(p.id),
                linea: p.linea || '',
                nombre: p.nombre || '',
                volumen: p.volumen || '',
                categoria: p.categoria || 'Masculino',
                precio: Number(p.precio) || 0,
                precioAnterior: anterior,
                badge: p.badge || null,
                rating: isNaN(rating) ? 5 : rating,
                imagen: resolverImagen(p.imagen),
                colores: Object.assign({}, COLORES_POR_DEFECTO, p.colores || {}),
                descripcion: p.descripcion || '',
                notas: { salida: notas.salida || '', corazon: notas.corazon || '', fondo: notas.fondo || '' },
                publicado: p.publicado !== false
            };
        }

        // Fila de la tabla (nombres con guion bajo) -> producto de la tienda
        function filaAProducto(f) {
            return normalizarProducto({
                id: f.id, linea: f.linea, nombre: f.nombre, volumen: f.volumen, categoria: f.categoria,
                precio: f.precio, precioAnterior: f.precio_anterior, badge: f.badge, rating: f.rating,
                imagen: f.imagen, colores: f.colores, descripcion: f.descripcion, notas: f.notas,
                publicado: f.publicado
            });
        }

        function usarCatalogoLocal() {
            productos = PRODUCTOS_RESPALDO.map(normalizarProducto);
            origenCatalogo = 'local';
        }

        // Carga SOLO los productos publicados. Devuelve true si salió bien.
        async function cargarProductosDesdeSupabase() {
            if (!supabaseCliente) return false;
            const control = new AbortController();
            const limite = setTimeout(() => control.abort(), 10000);
            try {
                const { data, error } = await supabaseCliente
                    .from(SUPABASE_CONFIG.tabla)
                    .select('*')
                    .eq('publicado', true)
                    .order('id', { ascending: true })
                    .abortSignal(control.signal);
                if (error) throw error;
                productos = (data || []).map(filaAProducto);
                origenCatalogo = 'supabase';
                return true;
            } catch (err) {
                console.error('[Tienda] No se pudieron cargar los productos desde Supabase:', err);
                return false;
            } finally {
                clearTimeout(limite);
            }
        }

        // Mantiene la bolsa al día con el catálogo real (precios y disponibilidad).
        function sincronizarCarritoConCatalogo() {
            if (origenCatalogo !== 'supabase') return;
            let huboCambios = false;
            let retirados = 0;
            carrito = carrito.filter(item => {
                const prod = productos.find(p => p.id === item.id);
                if (!prod) { retirados++; return false; }
                if (item.precio !== prod.precio || item.nombre !== prod.nombre ||
                    item.linea !== prod.linea || item.volumen !== prod.volumen) {
                    item.precio = prod.precio;
                    item.nombre = prod.nombre;
                    item.linea = prod.linea;
                    item.volumen = prod.volumen;
                    huboCambios = true;
                }
                return true;
            });
            if (huboCambios || retirados > 0) {
                guardarYActualizarCarrito();
                if (retirados > 0) mostrarToast('Algunos productos de tu bolsa ya no están disponibles y se quitaron.');
            }
        }

        // Vuelve a dibujar todo lo que depende del catálogo.
        function refrescarTienda() {
            sincronizarCarritoConCatalogo();
            renderizarProductos();
            actualizarCarritoUI();
            actualizarFavoritosUI();
            construirCarruselHero();
            actualizarImagenesColecciones();
            lucide.createIcons();
        }

        async function recargarCatalogoPublico() {
            const ok = await cargarProductosDesdeSupabase();
            if (ok) refrescarTienda();
            return ok;
        }

        function mostrarCargandoCatalogo() {
            const grid = document.getElementById('products-grid');
            const contador = document.getElementById('product-counter');
            if (grid) grid.innerHTML = '<p class="col-span-full text-center text-sm text-gray-500 py-16">Cargando perfumes…</p>';
            if (contador) contador.textContent = 'Cargando…';
        }


        function generarIlustracionHawas(prod) {
            const c = prod.colores;
            const uid = `hawas-${prod.id}-${Math.random().toString(36).slice(2, 6)}`;
            return `
                <svg viewBox="0 0 320 320" class="w-full h-full max-h-full select-none" role="img" aria-label="${prod.nombre}">
                    <defs>
                        <linearGradient id="box-${uid}" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stop-color="${c.cajaTop}"/>
                            <stop offset="100%" stop-color="${c.cajaBot}"/>
                        </linearGradient>
                        <linearGradient id="bottle-${uid}" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stop-color="${c.frascoTop}"/>
                            <stop offset="100%" stop-color="${c.frascoBot}"/>
                        </linearGradient>
                    </defs>
                    <ellipse cx="160" cy="286" rx="115" ry="12" fill="#E2E8F0" opacity="0.75"/>
                    <!-- Caja detrás -->
                    <rect x="148" y="88" width="114" height="186" rx="6" fill="url(#box-${uid})" stroke="#0F172A" stroke-opacity="0.15" stroke-width="1.5"/>
                    <rect x="164" y="122" width="82" height="52" rx="4" fill="#0F172A" fill-opacity="0.22" stroke="${c.acento}" stroke-opacity="0.55" stroke-width="1"/>
                    <text x="205" y="146" text-anchor="middle" fill="${c.texto}" font-family="'Plus Jakarta Sans', sans-serif" font-weight="800" font-size="13" letter-spacing="1.5">HAWAS</text>
                    <text x="205" y="159" text-anchor="middle" fill="${c.acento}" font-family="'Plus Jakarta Sans', sans-serif" font-weight="600" font-size="7.5" letter-spacing="1">FOR HIM</text>
                    <text x="205" y="196" text-anchor="middle" fill="${c.texto}" font-family="'Plus Jakarta Sans', sans-serif" font-weight="800" font-size="11" letter-spacing="1.8">${c.subtitulo}</text>
                    <text x="205" y="262" text-anchor="middle" fill="${c.acento}" font-family="'Plus Jakarta Sans', sans-serif" font-weight="600" font-size="7" letter-spacing="1">100 ML · EAU DE PARFUM</text>
                    <!-- Tapa entrelazada -->
                    <rect x="93" y="96" width="38" height="22" rx="4" fill="${c.tapa}" stroke="#0F172A" stroke-opacity="0.25" stroke-width="1"/>
                    <rect x="86" y="72" width="52" height="26" rx="6" fill="${c.tapa}" stroke="#0F172A" stroke-opacity="0.3" stroke-width="1.2"/>
                    <line x1="88" y1="79" x2="136" y2="79" stroke="#FFFFFF" stroke-opacity="0.35" stroke-width="2" stroke-dasharray="3 2"/>
                    <line x1="88" y1="86" x2="136" y2="86" stroke="#0F172A" stroke-opacity="0.35" stroke-width="2" stroke-dasharray="3 2"/>
                    <line x1="88" y1="92" x2="136" y2="92" stroke="#FFFFFF" stroke-opacity="0.3" stroke-width="2" stroke-dasharray="3 2"/>
                    <!-- Frasco principal -->
                    <rect x="58" y="118" width="108" height="162" rx="18" fill="url(#bottle-${uid})" stroke="#0F172A" stroke-opacity="0.22" stroke-width="1.8"/>
                    <rect x="65" y="125" width="94" height="148" rx="13" fill="none" stroke="#FFFFFF" stroke-opacity="0.35" stroke-width="1.5"/>
                    <path d="M112 126 Q116 196 92 262" fill="none" stroke="#FFFFFF" stroke-opacity="0.35" stroke-width="1.5"/>
                    <text x="112" y="176" text-anchor="middle" fill="${c.texto}" font-family="'Plus Jakarta Sans', sans-serif" font-weight="800" font-size="16" letter-spacing="1.5">HAWAS</text>
                    <text x="112" y="190" text-anchor="middle" fill="${c.acento}" font-family="'Plus Jakarta Sans', sans-serif" font-weight="600" font-size="8.5" letter-spacing="1">For Him</text>
                    <text x="112" y="216" text-anchor="middle" fill="${c.texto}" font-family="'Plus Jakarta Sans', sans-serif" font-weight="800" font-size="12" letter-spacing="2">${c.subtitulo}</text>
                    <text x="112" y="256" text-anchor="middle" fill="${c.acento}" font-family="'Plus Jakarta Sans', sans-serif" font-weight="700" font-size="8" letter-spacing="1.5">RASASI</text>
                </svg>
            `;
        }

        function renderizarVisualProducto(prod, altClass = "product-img w-full h-full object-contain rounded-xl cursor-pointer transition-transform duration-500") {
            if (prod.imagen && prod.imagen.trim() !== "") {
                return `
                    <img
                        src="${prod.imagen}"
                        alt="${prod.nombre}"
                        onclick="abrirModalProducto(${prod.id})"
                        class="${altClass}"
                    >
                `;
            }
            return `
                <div onclick="abrirModalProducto(${prod.id})" class="${altClass} flex items-center justify-center">
                    ${generarIlustracionHawas(prod)}
                </div>
            `;
        }

        /**
         * =====================================================================
         * ESTADO GLOBAL DE LA APLICACIÓN
         * =====================================================================
         */
        let carrito = JSON.parse(localStorage.getItem('dc_carrito_v3')) || [];
        let favoritos = JSON.parse(localStorage.getItem('dc_favoritos_v3')) || [];
        let clienteGuardado = JSON.parse(localStorage.getItem('dc_cliente_v3')) || null;
        let categoriaActual = 'Todos';
        let terminoBusqueda = '';
        let metodoEntrega = 'Envío a domicilio';
        let medioPago = 'Transferencia Bancaria';
        let cantidadModal = 1;
        let indicePromoTop = 0;

        const promosTop = [
            {
                html: 'Envío <span class="text-marca-celeste font-semibold">GRATIS</span> en compras superiores a $80.000 &nbsp;|&nbsp; <span class="underline decoration-marca-celeste">Aboná en Efectivo o Transferencia Bancaria</span>',
                accion: () => seleccionarCategoriaYScroll('Todos')
            },
            {
                html: 'Descubrí nuestra colección de <span class="text-marca-celeste font-semibold">Nicho y Exclusivos</span> &nbsp;|&nbsp; <span class="underline decoration-marca-celeste">Ver fragancias de autor</span>',
                accion: () => seleccionarCategoriaYScroll('Nicho y Exclusivos')
            },
            {
                html: '¿Buscás el regalo ideal? Conocé nuestros <span class="text-marca-celeste font-semibold">Sets y Regalos</span> con presentación oficial',
                accion: () => seleccionarCategoriaYScroll('Sets y Regalos')
            }
        ];

        function formatearPrecio(valor) {
            return CONFIG_TIENDA.moneda + valor.toLocaleString('es-AR');
        }

        /**
         * =====================================================================
         * INICIALIZACIÓN
         * =====================================================================
         */
        document.addEventListener('DOMContentLoaded', async () => {
            lucide.createIcons();
            actualizarDatosClienteUI();
            configurarEventListeners();
            configurarCarruselHero();
            configurarPanelAdmin();

            setInterval(() => cambiarPromoTop(1), 6000);

            const cliente = iniciarSupabase();
            if (cliente) {
                mostrarCargandoCatalogo();
                const ok = await cargarProductosDesdeSupabase();
                if (!ok) usarCatalogoLocal();
            } else {
                usarCatalogoLocal();
            }
            refrescarTienda();
            revisarHashAdmin();
        });

        function configurarEventListeners() {
            const inputDesktop = document.getElementById('search-input-desktop');
            const inputMobile = document.getElementById('search-input-mobile');

            const manejarBusqueda = (e) => {
                terminoBusqueda = e.target.value.toLowerCase().trim();
                inputDesktop.value = e.target.value;
                inputMobile.value = e.target.value;

                const btnClearD = document.getElementById('clear-search-desktop');
                const btnClearM = document.getElementById('clear-search-mobile');
                if (e.target.value.length > 0) {
                    btnClearD.classList.remove('hidden');
                    btnClearM.classList.remove('hidden');
                } else {
                    btnClearD.classList.add('hidden');
                    btnClearM.classList.add('hidden');
                }

                renderizarProductos();
            };

            inputDesktop.addEventListener('input', manejarBusqueda);
            inputMobile.addEventListener('input', manejarBusqueda);

            document.getElementById('open-cart-btn').addEventListener('click', abrirCarrito);
            document.getElementById('close-cart-btn').addEventListener('click', cerrarCarrito);
            document.getElementById('cart-overlay').addEventListener('click', cerrarCarrito);

            document.getElementById('fav-overlay').addEventListener('click', cerrarFavoritosDrawer);

            document.getElementById('mobile-menu-btn').addEventListener('click', () => {
                document.getElementById('mobile-menu-overlay').classList.remove('hidden');
                document.getElementById('mobile-menu-drawer').classList.remove('-translate-x-full');
            });
            document.getElementById('close-mobile-menu').addEventListener('click', cerrarMenuMovil);
            document.getElementById('mobile-menu-overlay').addEventListener('click', cerrarMenuMovil);

            document.getElementById('product-modal').addEventListener('click', (e) => {
                if (e.target.id === 'product-modal') cerrarModalProducto();
            });
            document.getElementById('account-modal').addEventListener('click', (e) => {
                if (e.target.id === 'account-modal') cerrarModalCuenta();
            });
            document.getElementById('info-modal').addEventListener('click', (e) => {
                if (e.target.id === 'info-modal') cerrarModalInfo();
            });
        }

        function cerrarMenuMovil() {
            document.getElementById('mobile-menu-overlay').classList.add('hidden');
            document.getElementById('mobile-menu-drawer').classList.add('-translate-x-full');
        }

        /**
         * =====================================================================
         * BARRA PROMOCIONAL SUPERIOR
         * =====================================================================
         */
        function cambiarPromoTop(delta) {
            indicePromoTop = (indicePromoTop + delta + promosTop.length) % promosTop.length;
            document.getElementById('top-bar-text').innerHTML = promosTop[indicePromoTop].html;
        }

        function accionPromoTop() {
            promosTop[indicePromoTop].accion();
        }

        /**
         * =====================================================================
         * BÚSQUEDA Y NAVEGACIÓN
         * =====================================================================
         */
        function enfocarBusquedaYCatalogo(origen) {
            const input = origen === 'desktop'
                ? document.getElementById('search-input-desktop')
                : document.getElementById('search-input-mobile');
            input.focus();
            document.getElementById('catalogo').scrollIntoView({ behavior: 'smooth' });
        }

        function limpiarBusqueda() {
            terminoBusqueda = '';
            document.getElementById('search-input-desktop').value = '';
            document.getElementById('search-input-mobile').value = '';
            document.getElementById('clear-search-desktop').classList.add('hidden');
            document.getElementById('clear-search-mobile').classList.add('hidden');
            renderizarProductos();
        }

        function resetearTodo(e) {
            if (e) e.preventDefault();
            limpiarBusqueda();
            document.getElementById('sort-select').value = 'destacados';
            filtrarPorCategoria('Todos');
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        function seleccionarCategoriaYScroll(cat) {
            filtrarPorCategoria(cat);
            document.getElementById('catalogo').scrollIntoView({ behavior: 'smooth' });
        }

        /**
         * =====================================================================
         * FILTRADO POR CATEGORÍA EXACTA
         * =====================================================================
         */
        function filtrarPorCategoria(cat) {
            categoriaActual = cat;

            document.querySelectorAll('.cat-filter-btn').forEach(btn => {
                if (btn.dataset.cat === cat) {
                    btn.className = 'cat-filter-btn px-5 py-2.5 rounded-full text-sm font-semibold bg-marca-negro text-marca-blanco shadow-xs transition-all';
                } else {
                    btn.className = 'cat-filter-btn px-5 py-2.5 rounded-full text-sm font-semibold bg-marca-grisSuave text-marca-negro border border-gray-200 hover:border-marca-celeste hover:bg-marca-celesteClaro/50 transition-all';
                }
            });

            document.querySelectorAll('.nav-cat-btn').forEach(btn => {
                if (btn.dataset.navCat === cat) {
                    btn.className = 'nav-cat-btn whitespace-nowrap px-4 py-1.5 rounded-full bg-marca-negro text-marca-blanco transition-all';
                } else {
                    btn.className = 'nav-cat-btn whitespace-nowrap px-4 py-1.5 rounded-full text-marca-negro hover:bg-marca-celesteClaro transition-all';
                }
            });

            document.getElementById('catalog-subtitle').textContent = cat === 'Todos' ? 'Catálogo Oficial' : 'Colección Seleccionada';
            document.getElementById('catalog-title').textContent = cat === 'Todos' ? 'Todos los Perfumes' : cat;

            renderizarProductos();
        }

        function renderizarProductos() {
            const grid = document.getElementById('products-grid');
            const emptyState = document.getElementById('empty-state');
            const counter = document.getElementById('product-counter');
            const orden = document.getElementById('sort-select').value;

            let filtrados = productos.filter(prod => {
                const coincideCat = categoriaActual === 'Todos' || prod.categoria === categoriaActual;
                const coincideBusqueda = !terminoBusqueda ||
                    prod.nombre.toLowerCase().includes(terminoBusqueda) ||
                    prod.linea.toLowerCase().includes(terminoBusqueda) ||
                    prod.categoria.toLowerCase().includes(terminoBusqueda) ||
                    prod.notas.salida.toLowerCase().includes(terminoBusqueda) ||
                    prod.notas.corazon.toLowerCase().includes(terminoBusqueda) ||
                    prod.notas.fondo.toLowerCase().includes(terminoBusqueda);

                return coincideCat && coincideBusqueda;
            });

            if (orden === 'menor-precio') {
                filtrados.sort((a, b) => a.precio - b.precio);
            } else if (orden === 'mayor-precio') {
                filtrados.sort((a, b) => b.precio - a.precio);
            } else if (orden === 'nombre-az') {
                filtrados.sort((a, b) => a.nombre.localeCompare(b.nombre));
            }

            counter.textContent = `Mostrando ${filtrados.length} ${filtrados.length === 1 ? 'producto' : 'productos'}`;

            if (filtrados.length === 0) {
                grid.innerHTML = '';
                emptyState.classList.remove('hidden');
                return;
            } else {
                emptyState.classList.add('hidden');
            }

            grid.innerHTML = filtrados.map(prod => {
                const esFavorito = favoritos.includes(prod.id);

                return `
                <article class="product-card bg-marca-blanco rounded-2xl border border-gray-100 hover:border-marca-celeste shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden group">

                    <div class="relative aspect-[3/4] bg-marca-blanco overflow-hidden p-2 flex items-center justify-center">
                        ${prod.badge ? `
                            <span class="absolute top-3 left-3 z-10 px-3 py-1 rounded-full text-[11px] font-bold tracking-wide uppercase ${prod.precioAnterior ? 'bg-marca-celeste text-marca-negro' : 'bg-marca-negro text-marca-blanco'}">
                                ${prod.badge}
                            </span>
                        ` : ''}

                        <button
                            onclick="toggleFavorito(${prod.id})"
                            aria-label="Guardar en favoritos"
                            class="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-marca-blanco/95 border border-gray-200 flex items-center justify-center text-marca-negro hover:border-marca-celeste transition-all shadow-xs"
                            title="${esFavorito ? 'Quitar de favoritos' : 'Guardar en favoritos'}"
                        >
                            <i data-lucide="heart" class="w-4 h-4 ${esFavorito ? 'fill-marca-celesteOscuro text-marca-celesteOscuro' : ''}"></i>
                        </button>

                        ${renderizarVisualProducto(prod)}

                        <button
                            onclick="abrirModalProducto(${prod.id})"
                            class="absolute bottom-3 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity duration-200 px-4 py-1.5 rounded-full bg-marca-blanco/95 text-marca-negro text-xs font-semibold shadow-md border border-gray-200 hover:border-marca-celeste whitespace-nowrap"
                        >
                            Vista Rápida
                        </button>
                    </div>

                    <div class="p-5 flex-1 flex flex-col justify-between">
                        <div>
                            <div class="flex items-center justify-between gap-2 mb-1">
                                <span class="text-xs font-bold uppercase tracking-wider text-marca-celesteOscuro">${prod.linea} · ${prod.volumen}</span>
                                <div class="flex items-center gap-1 text-xs font-semibold text-marca-negro">
                                    <i data-lucide="star" class="w-3.5 h-3.5 fill-marca-celeste text-marca-celeste"></i>
                                    <span>${prod.rating}</span>
                                </div>
                            </div>

                            <h3 onclick="abrirModalProducto(${prod.id})" class="font-semibold text-marca-negro text-base leading-snug hover:text-marca-celesteOscuro cursor-pointer transition-colors line-clamp-2">
                                ${prod.nombre}
                            </h3>

                            <p class="text-[11px] text-gray-500 mt-1">
                                ${prod.categoria} · ${prod.notas.salida}
                            </p>
                        </div>

                        <div class="mt-4 pt-3 border-t border-gray-50">
                            ${prod.precioAnterior ? `
                                <p class="text-xs text-gray-400 line-through">${formatearPrecio(prod.precioAnterior)}</p>
                            ` : '<div class="h-4"></div>'}

                            <p class="text-2xl font-bold text-marca-negro tracking-tight">
                                ${formatearPrecio(prod.precio)}
                            </p>

                            <p class="text-xs text-marca-celesteOscuro font-medium mt-0.5">
                                Efectivo o Transferencia Bancaria
                            </p>

                            <button
                                onclick="agregarAlCarrito(${prod.id}, 1)"
                                class="mt-4 w-full py-3 px-4 rounded-full bg-marca-negro text-marca-blanco text-sm font-semibold hover:bg-marca-celesteOscuro transition-all flex items-center justify-center gap-2 shadow-xs active:scale-98"
                            >
                                <i data-lucide="shopping-bag" class="w-4 h-4 text-marca-celeste"></i>
                                <span>Agregar</span>
                            </button>
                        </div>
                    </div>
                </article>
                `;
            }).join('');

            lucide.createIcons();
        }

        /**
         * =====================================================================
         * MODAL DE VISTA RÁPIDA / DETALLE OLFATIVO
         * =====================================================================
         */
        function cambiarCantidadModal(delta) {
            cantidadModal = Math.max(1, cantidadModal + delta);
            const display = document.getElementById('modal-qty-display');
            if (display) display.textContent = cantidadModal;
        }

        function abrirModalProducto(id) {
            const prod = productos.find(p => p.id === id);
            if (!prod) return;

            cantidadModal = 1;
            const modal = document.getElementById('product-modal');
            const content = document.getElementById('modal-content');

            content.innerHTML = `
                <div class="bg-marca-blanco p-4 sm:p-6 flex items-center justify-center">
                    <img
                        src="${prod.imagen}"
                        alt="${prod.nombre}"
                        class="w-full max-h-[32rem] object-contain rounded-2xl"
                        onerror="this.onerror=null; this.src='https://placehold.co/600x600/FFFFFF/0F172A?text=${encodeURIComponent(prod.nombre)}';"
                    >
                </div>
                <div class="p-6 sm:p-8 flex flex-col justify-between space-y-5">
                    <div>
                        <span class="inline-block px-3 py-1 rounded-full bg-marca-celesteClaro text-marca-celesteOscuro text-xs font-bold uppercase tracking-wider">
                            ${prod.categoria} · ${prod.linea} · ${prod.volumen}
                        </span>
                        <h2 class="font-serif text-2xl sm:text-3xl font-bold text-marca-negro mt-2">${prod.nombre}</h2>
                        <p class="text-sm text-gray-600 mt-3 leading-relaxed">${prod.descripcion}</p>

                        <div class="mt-5 bg-marca-grisSuave p-4 rounded-2xl border border-gray-100 space-y-2.5">
                            <p class="text-xs font-bold uppercase tracking-wider text-marca-negro flex items-center gap-1.5">
                                <i data-lucide="sparkles" class="w-4 h-4 text-marca-celesteOscuro"></i>
                                Pirámide Olfativa
                            </p>
                            <div class="text-xs space-y-1.5">
                                <p><span class="font-bold text-marca-negro">Salida:</span> <span class="text-gray-600">${prod.notas.salida}</span></p>
                                <p><span class="font-bold text-marca-negro">Corazón:</span> <span class="text-gray-600">${prod.notas.corazon}</span></p>
                                <p><span class="font-bold text-marca-negro">Fondo:</span> <span class="text-gray-600">${prod.notas.fondo}</span></p>
                            </div>
                        </div>
                    </div>

                    <div class="pt-4 border-t border-gray-100">
                        <div class="flex items-baseline gap-3">
                            <span class="text-3xl font-bold text-marca-negro">${formatearPrecio(prod.precio)}</span>
                            ${prod.precioAnterior ? `<span class="text-sm text-gray-400 line-through">${formatearPrecio(prod.precioAnterior)}</span>` : ''}
                        </div>
                        <p class="text-xs text-marca-celesteOscuro font-semibold mt-1">
                            Pago en Efectivo o Transferencia Bancaria
                        </p>

                        <div class="mt-4 flex items-center gap-3">
                            <div class="inline-flex items-center rounded-full bg-marca-grisSuave border border-gray-200 px-2 py-1.5">
                                <button type="button" onclick="cambiarCantidadModal(-1)" aria-label="Restar unidad" class="w-8 h-8 rounded-full flex items-center justify-center text-marca-negro hover:bg-marca-celesteClaro font-bold transition-colors">-</button>
                                <span id="modal-qty-display" class="px-3 text-sm font-bold text-marca-negro">1</span>
                                <button type="button" onclick="cambiarCantidadModal(1)" aria-label="Sumar unidad" class="w-8 h-8 rounded-full flex items-center justify-center text-marca-negro hover:bg-marca-celesteClaro font-bold transition-colors">+</button>
                            </div>

                            <button
                                onclick="agregarAlCarrito(${prod.id}, cantidadModal); cerrarModalProducto();"
                                class="flex-1 py-3.5 px-6 rounded-full bg-marca-negro text-marca-blanco font-bold text-sm hover:bg-marca-celesteOscuro transition-all flex items-center justify-center gap-2 shadow-md"
                            >
                                <i data-lucide="shopping-bag" class="w-4 h-4 text-marca-celeste"></i>
                                <span>Agregar a la bolsa</span>
                            </button>
                        </div>
                    </div>
                </div>
            `;

            modal.classList.remove('hidden');
            modal.classList.add('flex');
            lucide.createIcons();
        }

        function cerrarModalProducto() {
            const modal = document.getElementById('product-modal');
            modal.classList.add('hidden');
            modal.classList.remove('flex');
        }

        /**
         * =====================================================================
         * PANEL LATERAL DE FAVORITOS
         * =====================================================================
         */
        function abrirFavoritosDrawer() {
            document.getElementById('fav-overlay').classList.remove('hidden');
            document.getElementById('fav-drawer').classList.remove('translate-x-full');
            renderizarFavoritosDrawer();
        }

        function cerrarFavoritosDrawer() {
            document.getElementById('fav-overlay').classList.add('hidden');
            document.getElementById('fav-drawer').classList.add('translate-x-full');
        }

        function toggleFavorito(id) {
            const index = favoritos.indexOf(id);
            if (index === -1) {
                favoritos.push(id);
                mostrarToast("Guardado en tus favoritos");
            } else {
                favoritos.splice(index, 1);
                mostrarToast("Quitado de tus favoritos");
            }
            localStorage.setItem('dc_favoritos_v3', JSON.stringify(favoritos));
            actualizarFavoritosUI();
            renderizarProductos();
            renderizarFavoritosDrawer();
        }

        function actualizarFavoritosUI() {
            const badge = document.getElementById('fav-count');
            badge.textContent = favoritos.length;
            if (favoritos.length > 0) {
                badge.classList.remove('hidden');
            } else {
                badge.classList.add('hidden');
            }
        }

        function renderizarFavoritosDrawer() {
            const container = document.getElementById('fav-items-container');
            const productosFav = productos.filter(p => favoritos.includes(p.id));

            if (productosFav.length === 0) {
                container.innerHTML = `
                    <div class="h-full flex flex-col items-center justify-center text-center py-12">
                        <div class="w-16 h-16 rounded-full bg-marca-celesteClaro text-marca-celesteOscuro flex items-center justify-center mb-4">
                            <i data-lucide="heart" class="w-8 h-8"></i>
                        </div>
                        <h3 class="font-bold text-marca-negro text-lg">No tenés favoritos guardados</h3>
                        <p class="text-sm text-gray-500 mt-1 max-w-xs">Tocá el corazón en cualquier perfume del catálogo para guardarlo acá.</p>
                        <button onclick="cerrarFavoritosDrawer()" class="mt-6 px-6 py-2.5 rounded-full bg-marca-negro text-marca-blanco text-sm font-semibold hover:bg-marca-celesteOscuro transition-colors">
                            Explorar perfumes
                        </button>
                    </div>
                `;
                lucide.createIcons();
                return;
            }

            container.innerHTML = productosFav.map(prod => `
                <div class="flex gap-4 p-4 rounded-2xl bg-marca-grisSuave border border-gray-100 items-center">
                    <div class="w-16 h-16 rounded-xl bg-marca-blanco shrink-0 flex items-center justify-center overflow-hidden border border-gray-200">
                        <img
                            src="${prod.imagen}"
                            alt="${prod.nombre}"
                            class="w-full h-full object-contain"
                            onerror="this.onerror=null; this.src='https://placehold.co/200x200/FFFFFF/0F172A?text=${encodeURIComponent(prod.nombre)}';"
                        >
                    </div>
                    <div class="flex-1 min-w-0">
                        <p class="text-[11px] font-bold uppercase text-marca-celesteOscuro">${prod.linea} · ${prod.volumen}</p>
                        <h4 class="text-sm font-bold text-marca-negro truncate">${prod.nombre}</h4>
                        <p class="text-sm font-bold text-marca-negro mt-1">${formatearPrecio(prod.precio)}</p>

                        <div class="flex items-center gap-2 mt-2.5">
                            <button onclick="agregarAlCarrito(${prod.id}, 1); cerrarFavoritosDrawer(); abrirCarrito();" class="px-3.5 py-1.5 rounded-full bg-marca-negro text-marca-blanco text-xs font-semibold hover:bg-marca-celesteOscuro transition-colors">
                                Pasar a la bolsa
                            </button>
                            <button onclick="toggleFavorito(${prod.id})" class="px-2.5 py-1.5 rounded-full text-xs text-gray-500 hover:text-marca-negro underline">
                                Quitar
                            </button>
                        </div>
                    </div>
                </div>
            `).join('');

            lucide.createIcons();
        }

        /**
         * =====================================================================
         * LÓGICA DEL CARRITO DE COMPRAS & WHATSAPP
         * =====================================================================
         */
        function abrirCarrito() {
            document.getElementById('cart-overlay').classList.remove('hidden');
            document.getElementById('cart-drawer').classList.remove('translate-x-full');
        }

        function cerrarCarrito() {
            document.getElementById('cart-overlay').classList.add('hidden');
            document.getElementById('cart-drawer').classList.add('translate-x-full');
        }

        function agregarAlCarrito(id, cantidad = 1) {
            const prod = productos.find(p => p.id === id);
            if (!prod) return;

            const itemExistente = carrito.find(item => item.id === id);
            if (itemExistente) {
                itemExistente.cantidad += cantidad;
            } else {
                carrito.push({
                    id: prod.id,
                    nombre: prod.nombre,
                    volumen: prod.volumen,
                    linea: prod.linea,
                    precio: prod.precio,
                    cantidad: cantidad
                });
            }

            guardarYActualizarCarrito();
            const sufijo = cantidad > 1 ? ` (${cantidad} u.)` : '';
            mostrarToast(`"${prod.nombre}"${sufijo} agregado a tu bolsa`);
        }

        function cambiarCantidad(id, delta) {
            const item = carrito.find(i => i.id === id);
            if (!item) return;

            item.cantidad += delta;
            if (item.cantidad <= 0) {
                carrito = carrito.filter(i => i.id !== id);
            }
            guardarYActualizarCarrito();
        }

        function eliminarDelCarrito(id) {
            carrito = carrito.filter(i => i.id !== id);
            guardarYActualizarCarrito();
        }

        function vaciarCarrito() {
            carrito = [];
            guardarYActualizarCarrito();
            mostrarToast("Se vació tu bolsa de compras");
        }

        function seleccionarMetodoEntrega(metodo) {
            metodoEntrega = metodo;
            const btnEnvio = document.getElementById('btn-entrega-envio');
            const btnRetiro = document.getElementById('btn-entrega-retiro');
            document.getElementById('cart-delivery-label').textContent = metodo;

            if (metodo === 'Envío a domicilio') {
                btnEnvio.className = 'py-2 px-3 rounded-xl text-xs font-bold border border-marca-negro bg-marca-negro text-marca-blanco transition-all';
                btnRetiro.className = 'py-2 px-3 rounded-xl text-xs font-bold border border-gray-200 bg-marca-blanco text-marca-negro hover:border-marca-celeste transition-all';
            } else {
                btnRetiro.className = 'py-2 px-3 rounded-xl text-xs font-bold border border-marca-negro bg-marca-negro text-marca-blanco transition-all';
                btnEnvio.className = 'py-2 px-3 rounded-xl text-xs font-bold border border-gray-200 bg-marca-blanco text-marca-negro hover:border-marca-celeste transition-all';
            }
            actualizarCarritoUI();
        }

        function seleccionarMedioPago(pago) {
            medioPago = pago;
            const btnTransf = document.getElementById('btn-pago-transferencia');
            const btnEfec = document.getElementById('btn-pago-efectivo');
            document.getElementById('cart-payment-label').textContent = pago;

            if (pago === 'Transferencia Bancaria') {
                btnTransf.className = 'py-2 px-3 rounded-xl text-xs font-bold border border-marca-negro bg-marca-negro text-marca-blanco transition-all';
                btnEfec.className = 'py-2 px-3 rounded-xl text-xs font-bold border border-gray-200 bg-marca-blanco text-marca-negro hover:border-marca-celeste transition-all';
            } else {
                btnEfec.className = 'py-2 px-3 rounded-xl text-xs font-bold border border-marca-negro bg-marca-negro text-marca-blanco transition-all';
                btnTransf.className = 'py-2 px-3 rounded-xl text-xs font-bold border border-gray-200 bg-marca-blanco text-marca-negro hover:border-marca-celeste transition-all';
            }
        }

        function guardarYActualizarCarrito() {
            localStorage.setItem('dc_carrito_v3', JSON.stringify(carrito));
            actualizarCarritoUI();
        }

        function actualizarCarritoUI() {
            const container = document.getElementById('cart-items-container');
            const footer = document.getElementById('cart-footer');
            const emptyBtn = document.getElementById('empty-cart-btn');
            const countBadge = document.getElementById('cart-count');
            const subtotalEl = document.getElementById('cart-subtotal');
            const shippingEl = document.getElementById('cart-shipping');
            const totalEl = document.getElementById('cart-total');
            const shippingMsg = document.getElementById('free-shipping-msg');
            const shippingBar = document.getElementById('free-shipping-bar');

            const totalItems = carrito.reduce((acc, item) => acc + item.cantidad, 0);
            const subtotal = carrito.reduce((acc, item) => acc + (item.precio * item.cantidad), 0);

            countBadge.textContent = totalItems;

            const faltante = Math.max(0, CONFIG_TIENDA.montoEnvioGratis - subtotal);
            const porcentaje = Math.min(100, (subtotal / CONFIG_TIENDA.montoEnvioGratis) * 100);
            shippingBar.style.width = `${porcentaje}%`;

            if (subtotal === 0) {
                shippingMsg.innerHTML = `Sumá <strong>${formatearPrecio(CONFIG_TIENDA.montoEnvioGratis)}</strong> para obtener <strong>ENVÍO GRATIS</strong>`;
            } else if (faltante > 0) {
                shippingMsg.innerHTML = `¡Te faltan <strong>${formatearPrecio(faltante)}</strong> para tu <strong>ENVÍO GRATIS</strong>!`;
            } else {
                shippingMsg.innerHTML = `🎉 ¡Felicitaciones! Tenés <strong>ENVÍO GRATIS</strong> en tu pedido`;
            }

            if (carrito.length === 0) {
                footer.classList.add('hidden');
                emptyBtn.classList.add('hidden');
                container.innerHTML = `
                    <div class="h-full flex flex-col items-center justify-center text-center py-12">
                        <div class="w-16 h-16 rounded-full bg-marca-celesteClaro text-marca-celesteOscuro flex items-center justify-center mb-4">
                            <i data-lucide="shopping-bag" class="w-8 h-8"></i>
                        </div>
                        <h3 class="font-bold text-marca-negro text-lg">Tu bolsa está vacía</h3>
                        <p class="text-sm text-gray-500 mt-1 max-w-xs">Explorá nuestro catálogo masculino y elegí tus fragancias favoritas.</p>
                        <button onclick="cerrarCarrito()" class="mt-6 px-6 py-2.5 rounded-full bg-marca-negro text-marca-blanco text-sm font-semibold hover:bg-marca-celesteOscuro transition-colors">
                            Explorar fragancias
                        </button>
                    </div>
                `;
                lucide.createIcons();
                return;
            }

            footer.classList.remove('hidden');
            emptyBtn.classList.remove('hidden');
            subtotalEl.textContent = formatearPrecio(subtotal);

            if (metodoEntrega === 'Retiro en local') {
                shippingEl.textContent = 'Sin cargo (Local)';
            } else {
                shippingEl.textContent = faltante === 0 ? 'GRATIS' : 'A coordinar';
            }

            totalEl.textContent = formatearPrecio(subtotal);

            container.innerHTML = carrito.map(item => {
                const prodOriginal = productos.find(p => p.id === item.id) || item;
                const imgSrc = prodOriginal.imagen || item.imagen;
                return `
                <div class="flex gap-3.5 p-3.5 rounded-2xl bg-marca-grisSuave border border-gray-100 items-center">
                    <div class="w-16 h-16 rounded-xl bg-marca-blanco shrink-0 flex items-center justify-center overflow-hidden border border-gray-200">
                        <img
                            src="${imgSrc}"
                            alt="${item.nombre}"
                            class="w-full h-full object-contain"
                            onerror="this.onerror=null; this.src='https://placehold.co/200x200/FFFFFF/0F172A?text=${encodeURIComponent(item.nombre)}';"
                        >
                    </div>
                    <div class="flex-1 min-w-0">
                        <p class="text-[11px] font-bold uppercase text-marca-celesteOscuro">${item.linea} · ${item.volumen || ''}</p>
                        <h4 class="text-sm font-bold text-marca-negro truncate">${item.nombre}</h4>
                        <p class="text-sm font-semibold text-marca-negro mt-0.5">${formatearPrecio(item.precio * item.cantidad)}</p>

                        <div class="flex items-center justify-between mt-2">
                            <div class="inline-flex items-center rounded-full bg-marca-blanco border border-gray-200">
                                <button onclick="cambiarCantidad(${item.id}, -1)" aria-label="Restar" class="w-7 h-7 flex items-center justify-center text-marca-negro hover:text-marca-celesteOscuro font-bold">-</button>
                                <span class="px-2.5 text-xs font-bold">${item.cantidad}</span>
                                <button onclick="cambiarCantidad(${item.id}, 1)" aria-label="Sumar" class="w-7 h-7 flex items-center justify-center text-marca-negro hover:text-marca-celesteOscuro font-bold">+</button>
                            </div>
                            <button onclick="eliminarDelCarrito(${item.id})" aria-label="Eliminar producto" class="p-1.5 text-gray-400 hover:text-marca-negro transition-colors" title="Eliminar producto">
                                <i data-lucide="trash" class="w-4 h-4"></i>
                            </button>
                        </div>
                    </div>
                </div>
                `;
            }).join('');

            lucide.createIcons();
        }

        function finalizarCompraWhatsApp() {
            if (carrito.length === 0) return;

            const subtotal = carrito.reduce((acc, item) => acc + (item.precio * item.cantidad), 0);
            const notaInput = document.getElementById('cart-customer-note').value.trim();
            const nombreCliente = notaInput || (clienteGuardado ? clienteGuardado.nombre : '');
            const envioTexto = metodoEntrega === 'Retiro en local'
                ? 'Retiro en local (Sin cargo)'
                : (subtotal >= CONFIG_TIENDA.montoEnvioGratis ? 'Envío a domicilio GRATIS' : 'Envío a domicilio (A coordinar)');

            let mensaje = `Hola *${CONFIG_TIENDA.nombre}*! 👋 Quisiera realizar el siguiente pedido:\n\n`;
            if (nombreCliente) {
                mensaje += `*Cliente / Nota:* ${nombreCliente}\n\n`;
            }

            carrito.forEach(item => {
                mensaje += `• *${item.cantidad}x* ${item.nombre} (${item.linea} - ${item.volumen || '100 ml'}) - ${formatearPrecio(item.precio * item.cantidad)}\n`;
            });

            mensaje += `\n*Subtotal:* ${formatearPrecio(subtotal)}`;
            mensaje += `\n*Medio de pago:* ${medioPago}`;
            mensaje += `\n*Entrega:* ${envioTexto}`;
            mensaje += `\n*TOTAL A ABONAR:* ${formatearPrecio(subtotal)}\n\n`;
            mensaje += `¿Me confirman disponibilidad y datos para abonar por ${medioPago}? ¡Muchas gracias!`;

            const urlWhatsApp = `https://wa.me/${CONFIG_TIENDA.whatsappNumero}?text=${encodeURIComponent(mensaje)}`;
            window.open(urlWhatsApp, '_blank', 'noopener');
        }

        /**
         * =====================================================================
         * ASESORÍA WHATSAPP, MI CUENTA, NEWSLETTER Y MODALES INFORMATIVOS
         * =====================================================================
         */
        function consultarAsesoriaWhatsApp() {
            const mensaje = `Hola *${CONFIG_TIENDA.nombre}*! 👋 Quisiera recibir asesoramiento personalizado para elegir una fragancia masculina.`;
            const urlWhatsApp = `https://wa.me/${CONFIG_TIENDA.whatsappNumero}?text=${encodeURIComponent(mensaje)}`;
            window.open(urlWhatsApp, '_blank', 'noopener');
        }

        function consultarEstadoPedidoWhatsApp() {
            const nombre = clienteGuardado ? ` Soy ${clienteGuardado.nombre}.` : '';
            const mensaje = `Hola *${CONFIG_TIENDA.nombre}*! 👋${nombre} Quisiera consultar el estado de mi pedido.`;
            const urlWhatsApp = `https://wa.me/${CONFIG_TIENDA.whatsappNumero}?text=${encodeURIComponent(mensaje)}`;
            window.open(urlWhatsApp, '_blank', 'noopener');
        }

        function abrirModalCuenta() {
            if (clienteGuardado) {
                document.getElementById('client-name-input').value = clienteGuardado.nombre;
                document.getElementById('client-email-input').value = clienteGuardado.email;
            }
            const modal = document.getElementById('account-modal');
            modal.classList.remove('hidden');
            modal.classList.add('flex');
        }

        function cerrarModalCuenta() {
            const modal = document.getElementById('account-modal');
            modal.classList.add('hidden');
            modal.classList.remove('flex');
        }

        function guardarDatosCliente(e) {
            e.preventDefault();
            const nombre = document.getElementById('client-name-input').value.trim();
            const email = document.getElementById('client-email-input').value.trim();
            clienteGuardado = { nombre, email };
            localStorage.setItem('dc_cliente_v3', JSON.stringify(clienteGuardado));
            actualizarDatosClienteUI();
            cerrarModalCuenta();
            mostrarToast(`¡Bienvenido, ${nombre}! Tus datos fueron guardados.`);
        }

        function actualizarDatosClienteUI() {
            const label = document.getElementById('header-user-label');
            if (clienteGuardado && clienteGuardado.nombre) {
                label.textContent = clienteGuardado.nombre.split(' ')[0];
            } else {
                label.textContent = 'Mi Cuenta';
            }
        }

        function suscribirNewsletter(e) {
            e.preventDefault();
            const input = document.getElementById('newsletter-email');
            const feedback = document.getElementById('newsletter-feedback');
            if (!input.value.trim()) return;

            feedback.textContent = `¡Gracias! Suscribimos ${input.value.trim()} al Club Don Carlos.`;
            feedback.classList.remove('hidden');
            input.value = '';
            mostrarToast("Suscripción confirmada al Club Don Carlos");
        }

        function abrirModalInfo(tipo) {
            const contenidos = {
                nosotros: {
                    titulo: "Sobre Don Carlos Perfumería",
                    texto: "Somos una perfumería dedicada exclusivamente al universo masculino. Seleccionamos fragancias importadas de las casas más prestigiosas, perfumes nicho de autor y sets de regalo con atención cercana, asesoramiento olfativo real y garantía absoluta de autenticidad."
                },
                envios: {
                    titulo: "Políticas de Envío y Entregas",
                    texto: "Realizamos envíos a todo el país con embalaje protector de alta seguridad. Las compras superiores a $80.000 cuentan con envío sin cargo. También podés coordinar retiro sin costo en nuestro punto de entrega."
                },
                pagos: {
                    titulo: "Medios de Pago (Efectivo y Transferencia)",
                    texto: "Trabajamos exclusivamente con pagos en Efectivo (al retirar en el local o al recibir tu entrega coordinada) y Transferencia Bancaria (te enviamos el Alias/CBU al confirmar tu pedido por WhatsApp)."
                },
                cambios: {
                    titulo: "Garantía de Originalidad y Cambios",
                    texto: "Todas nuestras fragancias son 100% originales, cerradas en origen con celofán y estampilla correspondiente. Los cambios se realizan dentro de los 10 días corridos siempre que el producto conserve su celofán intacto sin abrir."
                }
            };

            const info = contenidos[tipo];
            if (!info) return;

            document.getElementById('info-modal-body').innerHTML = `
                <span class="inline-block px-3 py-1 rounded-full bg-marca-celesteClaro text-marca-celesteOscuro text-xs font-bold uppercase tracking-wider">Don Carlos Perfumería</span>
                <h3 class="font-serif text-2xl font-bold text-marca-negro">${info.titulo}</h3>
                <p class="text-sm text-gray-600 leading-relaxed">${info.texto}</p>
                <div class="pt-2">
                    <button onclick="cerrarModalInfo()" class="w-full py-3 rounded-full bg-marca-negro text-marca-blanco text-sm font-bold hover:bg-marca-celesteOscuro transition-colors">
                        Entendido
                    </button>
                </div>
            `;

            const modal = document.getElementById('info-modal');
            modal.classList.remove('hidden');
            modal.classList.add('flex');
        }

        function cerrarModalInfo() {
            const modal = document.getElementById('info-modal');
            modal.classList.add('hidden');
            modal.classList.remove('flex');
        }

        /**
         * =====================================================================
         * NOTIFICACIÓN FLOTANTE (TOAST)
         * =====================================================================
         */
        function mostrarToast(texto) {
            const container = document.getElementById('toast-container');
            const toast = document.createElement('div');
            toast.className = 'animate-toast bg-marca-negro text-marca-blanco px-4 py-3 rounded-2xl shadow-xl border border-marca-celeste/40 flex items-center gap-3 text-sm font-medium max-w-xs';
            toast.innerHTML = `
                <span class="w-2.5 h-2.5 rounded-full bg-marca-celeste shrink-0"></span>
                <span>${texto}</span>
            `;
            container.appendChild(toast);

            setTimeout(() => {
                toast.style.opacity = '0';
                toast.style.transform = 'translateY(10px)';
                toast.style.transition = 'all 0.3s ease';
                setTimeout(() => toast.remove(), 300);
            }, 3000);
        }

        // ===== Carrusel de imágenes del banner principal =====
        let heroActual = 0;
        let heroTimer = null;
        let heroToqueInicio = null;

        function heroTotalSlides() {
            const pista = document.getElementById('heroPista');
            return pista ? pista.children.length : 0;
        }

        function pintarHero() {
            const pista = document.getElementById('heroPista');
            const puntos = document.getElementById('heroPuntos');
            if (!pista || !puntos) return;
            pista.style.transform = 'translateX(-' + (heroActual * 100) + '%)';
            Array.prototype.forEach.call(puntos.children, function (b, i) {
                b.style.width = i === heroActual ? '1.5rem' : '0.5rem';
                b.style.background = i === heroActual ? '#0F172A' : '#CBD5E1';
            });
        }

        function irAHero(i) {
            const total = heroTotalSlides();
            if (!total) return;
            heroActual = (i + total) % total;
            pintarHero();
        }

        function reiniciarHero() {
            clearInterval(heroTimer);
            if (heroTotalSlides() > 1) {
                heroTimer = setInterval(function () { irAHero(heroActual + 1); }, 3500);
            }
        }

        // Arma (o vuelve a armar) las diapositivas con los productos que tienen foto.
        function construirCarruselHero() {
            const pista = document.getElementById('heroPista');
            const puntos = document.getElementById('heroPuntos');
            if (!pista || !puntos) return;
            clearInterval(heroTimer);
            pista.innerHTML = '';
            puntos.innerHTML = '';
            const slides = productos.filter(function (p) { return p.imagen; });
            slides.forEach(function (p, i) {
                const d = document.createElement('div');
                d.className = 'w-full h-full flex-shrink-0 flex items-start justify-center bg-white';
                d.style.minWidth = '100%';
                d.style.paddingBottom = '6rem';
                const im = document.createElement('img');
                im.src = p.imagen;
                im.alt = p.nombre;
                im.className = 'h-full w-full object-contain';
                im.draggable = false;
                d.appendChild(im);
                pista.appendChild(d);
                const b = document.createElement('button');
                b.type = 'button';
                b.setAttribute('aria-label', 'Ir a ' + p.nombre);
                b.className = 'h-2 rounded-full transition-all';
                b.addEventListener('click', function () { irAHero(i); reiniciarHero(); });
                puntos.appendChild(b);
            });
            heroActual = 0;
            pintarHero();
            reiniciarHero();
        }

        // Enlaza flechas, mouse y toque (se ejecuta una sola vez).
        function configurarCarruselHero() {
            const cont = document.getElementById('heroCarrusel');
            if (!cont) return;
            document.getElementById('heroPrev').addEventListener('click', function () { irAHero(heroActual - 1); reiniciarHero(); });
            document.getElementById('heroNext').addEventListener('click', function () { irAHero(heroActual + 1); reiniciarHero(); });
            cont.addEventListener('mouseenter', function () { clearInterval(heroTimer); });
            cont.addEventListener('mouseleave', reiniciarHero);
            cont.addEventListener('touchstart', function (e) { heroToqueInicio = e.touches[0].clientX; }, { passive: true });
            cont.addEventListener('touchend', function (e) {
                if (heroToqueInicio === null) return;
                const dx = e.changedTouches[0].clientX - heroToqueInicio;
                if (Math.abs(dx) > 40) { irAHero(heroActual + (dx < 0 ? 1 : -1)); reiniciarHero(); }
                heroToqueInicio = null;
            }, { passive: true });
        }

        // ===== Imágenes de las colecciones (círculos) =====
        // Cada círculo usa el producto indicado en data-prod-img; si ese producto
        // ya no existe o cambió de categoría, usa el primero de la categoría.
        function actualizarImagenesColecciones() {
            document.querySelectorAll('img[data-prod-img]').forEach(function (im) {
                const cat = im.dataset.prodCat || '';
                const idPreferido = Number(im.dataset.prodImg);
                let pr = productos.find(function (x) { return x.id === idPreferido && x.imagen && (!cat || x.categoria === cat); });
                if (!pr) pr = productos.find(function (x) { return x.imagen && (!cat || x.categoria === cat); });
                if (pr) { im.src = pr.imagen; } else { im.removeAttribute('src'); }
            });
        }

        /**
         * =====================================================================
         * PANEL ADMINISTRADOR (se abre entrando a  index.html#admin )
         * =====================================================================
         * - Inicia sesión con Supabase Auth (email y contraseña).
         * - Pregunta a Supabase (función public.es_admin) si la cuenta está en
         *   la tabla public.administradores. Si no está, no muestra nada.
         * - La seguridad REAL está en Supabase (RLS + políticas de Storage):
         *   aunque alguien manipule esta página, no puede escribir sin permiso.
         */
        const CATEGORIAS_ADMIN = ['Masculino', 'Nicho y Exclusivos', 'Sets y Regalos'];
        const adminEstado = { esAdmin: false, email: '', lista: [], editando: null, ocupado: false };

        function escaparHTML(t) {
            return String(t === null || t === undefined ? '' : t).replace(/[&<>"']/g, function (c) {
                return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
            });
        }

        function limpiarTexto(t) {
            return String(t === null || t === undefined ? '' : t).replace(/[<>]/g, '').trim();
        }

        function crearSlug(t) {
            const s = String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
                .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60);
            return s || 'producto';
        }

        function adminOverlay() { return document.getElementById('admin-overlay'); }

        function configurarPanelAdmin() {
            window.addEventListener('hashchange', revisarHashAdmin);
            document.addEventListener('keydown', function (e) {
                const ov = adminOverlay();
                if (e.key === 'Escape' && ov && !ov.classList.contains('hidden')) cerrarPanelAdmin();
            });
        }

        function revisarHashAdmin() {
            if (location.hash === '#admin') abrirPanelAdmin();
        }

        async function abrirPanelAdmin() {
            const ov = adminOverlay();
            if (!ov) return;
            ov.classList.remove('hidden');
            document.body.classList.add('overflow-hidden');
            if (!supabaseCliente) { adminVista('sinconfig'); return; }
            adminVista('cargando');
            await adminResolverSesion();
        }

        function cerrarPanelAdmin() {
            const ov = adminOverlay();
            if (ov) ov.classList.add('hidden');
            document.body.classList.remove('overflow-hidden');
            if (location.hash === '#admin') {
                history.replaceState(null, '', location.pathname + location.search);
            }
        }

        async function adminVerificarPermiso() {
            const { data, error } = await supabaseCliente.rpc('es_admin');
            return !error && data === true;
        }

        async function adminResolverSesion() {
            const { data } = await supabaseCliente.auth.getSession();
            const sesion = data && data.session;
            if (!sesion) {
                adminEstado.esAdmin = false;
                adminEstado.email = '';
                adminVista('login');
                return;
            }
            adminEstado.email = sesion.user && sesion.user.email ? sesion.user.email : '';
            adminEstado.esAdmin = await adminVerificarPermiso();
            if (!adminEstado.esAdmin) { adminVista('sinpermiso'); return; }
            await adminCargarLista();
            adminVista('lista');
        }

        async function adminIniciarSesion(e) {
            e.preventDefault();
            const email = document.getElementById('adm-email').value.trim();
            const clave = document.getElementById('adm-clave').value;
            adminMensaje('Ingresando…', 'info');
            const { error } = await supabaseCliente.auth.signInWithPassword({ email: email, password: clave });
            if (error) {
                adminMensaje('Email o contraseña incorrectos.', 'error');
                return;
            }
            adminVista('cargando');
            await adminResolverSesion();
        }

        async function adminCerrarSesion() {
            await supabaseCliente.auth.signOut();
            adminEstado.esAdmin = false;
            adminEstado.email = '';
            adminEstado.lista = [];
            adminVista('login');
        }

        async function adminCargarLista() {
            const { data, error } = await supabaseCliente
                .from(SUPABASE_CONFIG.tabla).select('*').order('id', { ascending: true });
            if (error) throw error;
            adminEstado.lista = data || [];
        }

        function adminMensaje(texto, tipo) {
            const el = document.getElementById('admin-mensaje');
            if (!el) return;
            const colores = { error: 'text-red-600', ok: 'text-emerald-600', info: 'text-gray-500' };
            el.className = 'text-sm font-medium min-h-[1.25rem] ' + (colores[tipo] || colores.info);
            el.textContent = texto || '';
        }

        function adminTraducirError(err) {
            const msg = (err && err.message ? err.message : String(err || '')).toLowerCase();
            if (msg.includes('row-level security') || msg.includes('permission denied') || msg.includes('violates row') || msg.includes('permiso')) {
                return 'Supabase rechazó la operación: tu cuenta no tiene permiso (revisá que esté en public.administradores y las políticas de Storage).';
            }
            if (msg.includes('relation') && msg.includes('does not exist')) {
                return 'La tabla de productos no existe todavía. Ejecutá supabase_1_estructura.sql.';
            }
            if (msg.includes('duplicate') || msg.includes('already exists')) {
                return 'Ya existe un archivo con ese nombre. Intentá de nuevo.';
            }
            return 'No se pudo completar la operación: ' + (err && err.message ? err.message : 'error desconocido');
        }

        // ---------- Vistas ----------
        function adminVista(nombre) {
            const cont = document.getElementById('admin-contenido');
            const sesion = document.getElementById('admin-sesion');
            if (!cont) return;
            if (sesion) {
                sesion.innerHTML = (adminEstado.email && nombre !== 'login')
                    ? '<span class="hidden sm:inline text-xs text-gray-500 truncate max-w-[12rem]">' + escaparHTML(adminEstado.email) + '</span>' +
                      '<button type="button" onclick="adminCerrarSesion()" class="text-xs font-semibold px-3 py-1.5 rounded-full border border-gray-200 hover:border-marca-celeste hover:bg-marca-celesteClaro transition">Cerrar sesión</button>'
                    : '';
            }
            if (nombre === 'cargando') {
                cont.innerHTML = '<p class="py-10 text-center text-sm text-gray-500">Cargando…</p>';
            } else if (nombre === 'sinconfig') {
                cont.innerHTML = '<div class="py-8 text-center space-y-2"><p class="font-semibold">Supabase todavía no está configurado.</p>' +
                    '<p class="text-sm text-gray-500">Abrí <strong>script.js</strong>, completá <strong>SUPABASE_CONFIG.url</strong> y <strong>SUPABASE_CONFIG.anonKey</strong> con la URL y la clave pública de tu proyecto y volvé a subir el archivo.</p></div>';
            } else if (nombre === 'login') {
                cont.innerHTML =
                    '<form onsubmit="adminIniciarSesion(event)" class="max-w-sm mx-auto space-y-4 py-4">' +
                    '<p class="text-sm text-gray-500 text-center">Ingresá con la cuenta de administrador.</p>' +
                    '<div><label for="adm-email" class="block text-xs font-bold uppercase tracking-wider text-marca-celesteOscuro mb-1">Email</label>' +
                    '<input id="adm-email" type="email" required autocomplete="username" class="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-marca-grisSuave text-sm focus:outline-none focus:border-marca-celeste"></div>' +
                    '<div><label for="adm-clave" class="block text-xs font-bold uppercase tracking-wider text-marca-celesteOscuro mb-1">Contraseña</label>' +
                    '<input id="adm-clave" type="password" required autocomplete="current-password" class="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-marca-grisSuave text-sm focus:outline-none focus:border-marca-celeste"></div>' +
                    '<button type="submit" class="w-full py-3 rounded-full bg-marca-negro text-marca-blanco text-sm font-bold hover:bg-marca-celesteOscuro transition">Ingresar</button>' +
                    '<p id="admin-mensaje" class="text-sm font-medium min-h-[1.25rem] text-gray-500 text-center"></p></form>';
            } else if (nombre === 'sinpermiso') {
                cont.innerHTML = '<div class="py-8 text-center space-y-2"><p class="font-semibold">Esta cuenta no tiene permisos de administrador.</p>' +
                    '<p class="text-sm text-gray-500">La cuenta <strong>' + escaparHTML(adminEstado.email) + '</strong> no figura en la tabla de administradores. Cerrá sesión e ingresá con la cuenta correcta.</p></div>';
            } else if (nombre === 'lista') {
                adminRenderLista();
            }
        }

        function adminRenderLista() {
            const cont = document.getElementById('admin-contenido');
            const filas = adminEstado.lista.map(function (fila) {
                const p = filaAProducto(fila);
                const miniatura = p.imagen
                    ? '<img src="' + escaparHTML(p.imagen) + '" alt="" class="w-14 h-14 object-contain bg-white rounded-lg border border-gray-100 shrink-0">'
                    : '<div class="w-14 h-14 rounded-lg bg-white border border-gray-100 shrink-0 flex items-center justify-center text-[10px] text-gray-400 text-center">Sin foto</div>';
                const estado = p.publicado
                    ? '<span class="text-emerald-600">Publicado</span>'
                    : '<span class="text-amber-600">Oculto</span>';
                return '<div class="flex items-center gap-3 p-3 rounded-2xl border border-gray-100 bg-marca-grisSuave">' + miniatura +
                    '<div class="flex-1 min-w-0"><p class="font-semibold text-sm truncate">' + escaparHTML(p.nombre) + '</p>' +
                    '<p class="text-xs text-gray-500 truncate">' + escaparHTML(p.categoria) + ' · ' + escaparHTML(formatearPrecio(p.precio)) + ' · ' + estado + '</p></div>' +
                    '<div class="flex flex-wrap gap-1.5 justify-end">' +
                    '<button type="button" onclick="adminEditar(' + p.id + ')" class="text-xs font-semibold px-3 py-1.5 rounded-full bg-marca-negro text-marca-blanco hover:bg-marca-celesteOscuro transition">Editar</button>' +
                    '<button type="button" onclick="adminAlternarPublicado(' + p.id + ')" class="text-xs font-semibold px-3 py-1.5 rounded-full border border-gray-200 hover:border-marca-celeste transition">' + (p.publicado ? 'Ocultar' : 'Publicar') + '</button>' +
                    '<button type="button" onclick="adminEliminar(' + p.id + ')" class="text-xs font-semibold px-3 py-1.5 rounded-full border border-red-200 text-red-600 hover:bg-red-50 transition">Eliminar</button>' +
                    '</div></div>';
            }).join('');
            cont.innerHTML =
                '<div class="flex flex-wrap items-center justify-between gap-3 mb-4">' +
                '<p class="text-sm text-gray-500">' + adminEstado.lista.length + ' producto' + (adminEstado.lista.length === 1 ? '' : 's') + ' en la tienda</p>' +
                '<button type="button" onclick="adminNuevo()" class="text-sm font-bold px-5 py-2.5 rounded-full bg-marca-negro text-marca-blanco hover:bg-marca-celesteOscuro transition">+ Nuevo producto</button></div>' +
                '<p id="admin-mensaje" class="text-sm font-medium min-h-[1.25rem] text-gray-500 mb-2"></p>' +
                '<div class="space-y-2.5">' + (filas || '<p class="py-8 text-center text-sm text-gray-500">Todavía no hay productos. Tocá “Nuevo producto”.</p>') + '</div>';
        }

        function adminNuevo() {
            adminEstado.editando = null;
            adminRenderForm();
        }

        function adminEditar(id) {
            const fila = adminEstado.lista.find(function (f) { return f.id === id; });
            if (!fila) return;
            adminEstado.editando = fila;
            adminRenderForm();
        }

        function adminRenderForm() {
            const cont = document.getElementById('admin-contenido');
            const f = adminEstado.editando;
            const p = f ? filaAProducto(f) : null;
            const v = function (x) { return escaparHTML(x === null || x === undefined ? '' : x); };
            const cat = p ? p.categoria : 'Masculino';
            const opcionesCat = CATEGORIAS_ADMIN.map(function (c) {
                return '<option value="' + escaparHTML(c) + '"' + (c === cat ? ' selected' : '') + '>' + escaparHTML(c) + '</option>';
            }).join('');
            const campo = 'w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-marca-grisSuave text-sm focus:outline-none focus:border-marca-celeste';
            const etiqueta = 'block text-xs font-bold uppercase tracking-wider text-marca-celesteOscuro mb-1';
            const preview = p && p.imagen
                ? '<img id="adm-preview" src="' + escaparHTML(p.imagen) + '" alt="" class="w-full h-full object-contain">'
                : '<img id="adm-preview" src="" alt="" class="w-full h-full object-contain hidden"><span id="adm-sinfoto" class="text-xs text-gray-400">Sin foto</span>';
            cont.innerHTML =
                '<form id="adm-form" onsubmit="adminGuardar(event)" class="space-y-4">' +
                '<div class="flex items-center justify-between"><h3 class="font-serif text-xl font-bold">' + (f ? 'Editar producto' : 'Nuevo producto') + '</h3>' +
                '<button type="button" onclick="adminVolverALista()" class="text-xs font-semibold px-3 py-1.5 rounded-full border border-gray-200 hover:border-marca-celeste transition">Volver</button></div>' +
                '<div class="grid sm:grid-cols-2 gap-4">' +
                '<div class="sm:col-span-2"><label class="' + etiqueta + '" for="adm-nombre">Nombre *</label><input id="adm-nombre" required maxlength="120" class="' + campo + '" value="' + v(p && p.nombre) + '"></div>' +
                '<div><label class="' + etiqueta + '" for="adm-linea">Línea / marca *</label><input id="adm-linea" required maxlength="80" class="' + campo + '" placeholder="Ej: Armaf · 100 ml" value="' + v(p && p.linea) + '"></div>' +
                '<div><label class="' + etiqueta + '" for="adm-volumen">Volumen</label><input id="adm-volumen" maxlength="30" class="' + campo + '" placeholder="100 ml" value="' + v(p ? p.volumen : '100 ml') + '"></div>' +
                '<div><label class="' + etiqueta + '" for="adm-categoria">Categoría *</label><select id="adm-categoria" class="' + campo + '">' + opcionesCat + '</select></div>' +
                '<div><label class="' + etiqueta + '" for="adm-badge">Etiqueta (opcional)</label><input id="adm-badge" maxlength="40" class="' + campo + '" placeholder="Ej: Eau de Parfum" value="' + v(p && p.badge) + '"></div>' +
                '<div><label class="' + etiqueta + '" for="adm-precio">Precio ($) *</label><input id="adm-precio" type="number" min="0" step="1" required class="' + campo + '" value="' + v(p ? p.precio : '') + '"></div>' +
                '<div><label class="' + etiqueta + '" for="adm-precio-ant">Precio anterior ($, opcional)</label><input id="adm-precio-ant" type="number" min="0" step="1" class="' + campo + '" value="' + v(p && p.precioAnterior) + '"></div>' +
                '<div><label class="' + etiqueta + '" for="adm-rating">Valoración (0 a 5)</label><input id="adm-rating" type="number" min="0" max="5" step="0.1" class="' + campo + '" value="' + v(p ? p.rating : 5) + '"></div>' +
                '<div class="flex items-end"><label class="flex items-center gap-2 text-sm font-medium cursor-pointer"><input id="adm-publicado" type="checkbox" class="w-4 h-4"' + (!p || p.publicado ? ' checked' : '') + '> Publicado (visible en la tienda)</label></div>' +
                '<div class="sm:col-span-2"><label class="' + etiqueta + '" for="adm-descripcion">Descripción</label><textarea id="adm-descripcion" rows="3" maxlength="600" class="' + campo + '">' + v(p && p.descripcion) + '</textarea></div>' +
                '<div><label class="' + etiqueta + '" for="adm-nota-salida">Notas de salida</label><input id="adm-nota-salida" maxlength="120" class="' + campo + '" value="' + v(p && p.notas.salida) + '"></div>' +
                '<div><label class="' + etiqueta + '" for="adm-nota-corazon">Notas de corazón</label><input id="adm-nota-corazon" maxlength="120" class="' + campo + '" value="' + v(p && p.notas.corazon) + '"></div>' +
                '<div class="sm:col-span-2"><label class="' + etiqueta + '" for="adm-nota-fondo">Notas de fondo</label><input id="adm-nota-fondo" maxlength="120" class="' + campo + '" value="' + v(p && p.notas.fondo) + '"></div>' +
                '</div>' +
                '<div class="flex items-center gap-4 p-3 rounded-2xl border border-gray-100 bg-marca-grisSuave">' +
                '<div class="w-24 h-24 bg-white rounded-xl border border-gray-100 shrink-0 flex items-center justify-center overflow-hidden">' + preview + '</div>' +
                '<div class="flex-1 min-w-0"><label class="' + etiqueta + '" for="adm-imagen">' + (f ? 'Reemplazar foto' : 'Foto del producto') + '</label>' +
                '<input id="adm-imagen" type="file" accept="image/png,image/jpeg,image/webp" onchange="adminPrevisualizar(this)" class="block w-full text-xs">' +
                '<p class="text-[11px] text-gray-500 mt-1">PNG, JPG o WEBP, hasta 5 MB. Se sube al bucket “' + escaparHTML(SUPABASE_CONFIG.bucket) + '”.</p></div></div>' +
                '<p id="admin-mensaje" class="text-sm font-medium min-h-[1.25rem] text-gray-500"></p>' +
                '<div class="flex gap-3"><button id="adm-guardar" type="submit" class="flex-1 py-3 rounded-full bg-marca-negro text-marca-blanco text-sm font-bold hover:bg-marca-celesteOscuro transition disabled:opacity-60">Guardar</button>' +
                '<button type="button" onclick="adminVolverALista()" class="px-6 py-3 rounded-full border border-gray-200 text-sm font-semibold hover:border-marca-celeste transition">Cancelar</button></div>' +
                '</form>';
        }

        function adminPrevisualizar(input) {
            const archivo = input.files && input.files[0];
            const img = document.getElementById('adm-preview');
            const sin = document.getElementById('adm-sinfoto');
            if (!archivo || !img) return;
            img.src = URL.createObjectURL(archivo);
            img.classList.remove('hidden');
            if (sin) sin.classList.add('hidden');
        }

        function adminVolverALista() {
            adminEstado.editando = null;
            adminVista('lista');
        }

        // ---------- Imágenes (Storage) ----------
        function adminRutaEnBucket(url) {
            if (!url) return null;
            const marca = '/storage/v1/object/public/' + SUPABASE_CONFIG.bucket + '/';
            const i = String(url).indexOf(marca);
            if (i < 0) return null;
            try { return decodeURIComponent(String(url).slice(i + marca.length).split('?')[0]); } catch (e) { return null; }
        }

        async function adminSubirImagen(archivo, nombre) {
            const tipos = { 'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp' };
            const ext = tipos[archivo.type];
            if (!ext) throw new Error('La foto debe ser PNG, JPG o WEBP.');
            if (archivo.size > 5 * 1024 * 1024) throw new Error('La foto supera los 5 MB.');
            // Nombre nuevo en cada subida: evita problemas de caché y no requiere permiso de reemplazo.
            const ruta = crearSlug(nombre) + '-' + Date.now() + '.' + ext;
            const { error } = await supabaseCliente.storage.from(SUPABASE_CONFIG.bucket)
                .upload(ruta, archivo, { contentType: archivo.type, cacheControl: '31536000', upsert: false });
            if (error) throw error;
            const { data } = supabaseCliente.storage.from(SUPABASE_CONFIG.bucket).getPublicUrl(ruta);
            return data.publicUrl;
        }

        // Borra una foto del bucket (si ya nadie la usa). Si no hay permiso, se ignora.
        async function adminBorrarImagen(url) {
            try {
                const ruta = adminRutaEnBucket(url);
                if (!ruta) return;
                const { data } = await supabaseCliente.from(SUPABASE_CONFIG.tabla).select('id').eq('imagen', url);
                if (data && data.length > 0) return;
                await supabaseCliente.storage.from(SUPABASE_CONFIG.bucket).remove([ruta]);
            } catch (e) { console.warn('[Admin] No se pudo borrar la foto anterior:', e); }
        }

        // ---------- Guardar / alternar / eliminar ----------
        async function adminGuardar(e) {
            e.preventDefault();
            if (adminEstado.ocupado) return;

            const nombre = limpiarTexto(document.getElementById('adm-nombre').value);
            const linea = limpiarTexto(document.getElementById('adm-linea').value);
            const volumen = limpiarTexto(document.getElementById('adm-volumen').value) || '100 ml';
            const categoria = document.getElementById('adm-categoria').value;
            const badge = limpiarTexto(document.getElementById('adm-badge').value) || null;
            const precio = parseInt(document.getElementById('adm-precio').value, 10);
            const anteriorTxt = document.getElementById('adm-precio-ant').value.trim();
            const precioAnterior = anteriorTxt === '' ? null : parseInt(anteriorTxt, 10);
            const rating = parseFloat(document.getElementById('adm-rating').value);
            const publicado = document.getElementById('adm-publicado').checked;
            const descripcion = limpiarTexto(document.getElementById('adm-descripcion').value);
            const notas = {
                salida: limpiarTexto(document.getElementById('adm-nota-salida').value),
                corazon: limpiarTexto(document.getElementById('adm-nota-corazon').value),
                fondo: limpiarTexto(document.getElementById('adm-nota-fondo').value)
            };
            const archivo = document.getElementById('adm-imagen').files[0] || null;

            if (!nombre || !linea) { adminMensaje('Completá el nombre y la línea.', 'error'); return; }
            if (!CATEGORIAS_ADMIN.includes(categoria)) { adminMensaje('Elegí una categoría válida.', 'error'); return; }
            if (isNaN(precio) || precio < 0) { adminMensaje('El precio debe ser un número entero mayor o igual a 0.', 'error'); return; }
            if (precioAnterior !== null && (isNaN(precioAnterior) || precioAnterior < 0)) { adminMensaje('El precio anterior no es válido.', 'error'); return; }
            if (isNaN(rating) || rating < 0 || rating > 5) { adminMensaje('La valoración debe estar entre 0 y 5.', 'error'); return; }

            const boton = document.getElementById('adm-guardar');
            adminEstado.ocupado = true;
            if (boton) boton.disabled = true;
            adminMensaje(archivo ? 'Subiendo foto y guardando…' : 'Guardando…', 'info');

            let urlNueva = null;
            try {
                if (archivo) urlNueva = await adminSubirImagen(archivo, nombre);

                const datos = {
                    nombre: nombre, linea: linea, volumen: volumen, categoria: categoria,
                    precio: precio, precio_anterior: precioAnterior, badge: badge,
                    rating: Math.round(rating * 10) / 10, descripcion: descripcion, notas: notas, publicado: publicado
                };
                const editando = adminEstado.editando;

                if (editando) {
                    if (urlNueva) datos.imagen = urlNueva;
                    const { data, error } = await supabaseCliente.from(SUPABASE_CONFIG.tabla)
                        .update(datos).eq('id', editando.id).select();
                    if (error) throw error;
                    if (!data || data.length === 0) throw new Error('permiso: Supabase no modificó ninguna fila');
                    if (urlNueva && editando.imagen) await adminBorrarImagen(editando.imagen);
                } else {
                    datos.imagen = urlNueva;
                    datos.colores = COLORES_POR_DEFECTO;
                    const { data, error } = await supabaseCliente.from(SUPABASE_CONFIG.tabla)
                        .insert(datos).select();
                    if (error) throw error;
                    if (!data || data.length === 0) throw new Error('permiso: Supabase no creó el producto');
                }

                await adminCargarLista();
                await recargarCatalogoPublico();
                adminEstado.editando = null;
                adminVista('lista');
                adminMensaje('Producto guardado correctamente.', 'ok');
            } catch (err) {
                console.error('[Admin] Error al guardar:', err);
                if (urlNueva) {
                    // Si la foto se subió pero el guardado falló, se limpia para no dejar archivos sueltos.
                    try { await supabaseCliente.storage.from(SUPABASE_CONFIG.bucket).remove([adminRutaEnBucket(urlNueva)]); } catch (x) { /* sin permiso: se ignora */ }
                }
                adminMensaje(adminTraducirError(err), 'error');
                if (boton) boton.disabled = false;
            } finally {
                adminEstado.ocupado = false;
            }
        }

        async function adminAlternarPublicado(id) {
            const fila = adminEstado.lista.find(function (f) { return f.id === id; });
            if (!fila || adminEstado.ocupado) return;
            adminEstado.ocupado = true;
            try {
                const { data, error } = await supabaseCliente.from(SUPABASE_CONFIG.tabla)
                    .update({ publicado: !fila.publicado }).eq('id', id).select();
                if (error) throw error;
                if (!data || data.length === 0) throw new Error('permiso: Supabase no modificó ninguna fila');
                await adminCargarLista();
                await recargarCatalogoPublico();
                adminRenderLista();
                adminMensaje(fila.publicado ? 'Producto ocultado.' : 'Producto publicado.', 'ok');
            } catch (err) {
                console.error('[Admin] Error al cambiar estado:', err);
                adminMensaje(adminTraducirError(err), 'error');
            } finally {
                adminEstado.ocupado = false;
            }
        }

        async function adminEliminar(id) {
            const fila = adminEstado.lista.find(function (f) { return f.id === id; });
            if (!fila || adminEstado.ocupado) return;
            if (!window.confirm('¿Eliminar "' + fila.nombre + '"? También se borrará su foto del bucket. Esta acción no se puede deshacer.')) return;
            adminEstado.ocupado = true;
            try {
                const { data, error } = await supabaseCliente.from(SUPABASE_CONFIG.tabla)
                    .delete().eq('id', id).select();
                if (error) throw error;
                if (!data || data.length === 0) throw new Error('permiso: Supabase no eliminó ninguna fila');
                if (fila.imagen) await adminBorrarImagen(fila.imagen);
                await adminCargarLista();
                await recargarCatalogoPublico();
                adminRenderLista();
                adminMensaje('Producto eliminado.', 'ok');
            } catch (err) {
                console.error('[Admin] Error al eliminar:', err);
                adminMensaje(adminTraducirError(err), 'error');
            } finally {
                adminEstado.ocupado = false;
            }
        }

