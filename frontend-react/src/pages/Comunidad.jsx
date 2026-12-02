import { useState, useEffect } from 'react';
import { comunidadService } from '../services/api';
import { useAuthStore } from '../store/authStore';
import BentoCard from '../components/ui/BentoCard';
import AuroraButton from '../components/ui/AuroraButton';
import { Users, Heart, MessageCircle, Send, Loader2, X } from 'lucide-react';

export default function Comunidad() {
  const { user } = useAuthStore();
  const [posts, setPosts] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [mostrarForm, setMostrarForm] = useState(false);
  const [nuevoPost, setNuevoPost] = useState({ titulo: '', contenido: '', categoria: 'general' });
  const [guardando, setGuardando] = useState(false);
  const [comentarioAbierto, setComentarioAbierto] = useState(null);
  const [nuevoComentario, setNuevoComentario] = useState('');

  useEffect(() => { cargarPosts(); }, []);

  const cargarPosts = async () => {
    try {
      const res = await comunidadService.getPosts();
      setPosts(res.data.posts || res.data || []);
    } catch (error) {
      console.error('Error al cargar posts:', error);
    } finally {
      setCargando(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!nuevoPost.titulo.trim() || !nuevoPost.contenido.trim()) return;
    try {
      setGuardando(true);
      await comunidadService.crearPost(nuevoPost);
      setNuevoPost({ titulo: '', contenido: '', categoria: 'general' });
      setMostrarForm(false);
      await cargarPosts();
    } catch (error) {
      console.error('Error al crear post:', error);
    } finally {
      setGuardando(false);
    }
  };

  const handleLike = async (postId) => {
    try {
      await comunidadService.likePost(postId);
      await cargarPosts();
    } catch (error) {
      console.error('Error al dar like:', error);
    }
  };

  const handleComentario = async (postId) => {
    if (!nuevoComentario.trim()) return;
    try {
      await comunidadService.crearComentario(postId, { contenido: nuevoComentario });
      setNuevoComentario('');
      setComentarioAbierto(null);
      await cargarPosts();
    } catch (error) {
      console.error('Error al comentar:', error);
    }
  };

  const categorias = ['general', 'apoyo', 'experiencias', 'consejos', 'preguntas'];

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Users className="text-calm-primary w-8 h-8" />
          <div>
            <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Comunidad</h1>
            <p className="text-slate-500 dark:text-slate-400">Un espacio seguro para compartir.</p>
          </div>
        </div>
        <AuroraButton variant="primary" onClick={() => setMostrarForm(!mostrarForm)}>
          {mostrarForm ? <X className="w-4 h-4" /> : <MessageCircle className="w-4 h-4" />}
          {mostrarForm ? 'Cancelar' : 'Nuevo post'}
        </AuroraButton>
      </div>

      {mostrarForm && (
        <BentoCard>
          <h2 className="text-lg font-semibold mb-4">Crear publicacion</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              value={nuevoPost.titulo}
              onChange={(e) => setNuevoPost({ ...nuevoPost, titulo: e.target.value })}
              placeholder="Titulo"
              required
              className="w-full px-4 py-2.5 rounded-bento-sm border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-calm-primary outline-none"
            />
            <select
              value={nuevoPost.categoria}
              onChange={(e) => setNuevoPost({ ...nuevoPost, categoria: e.target.value })}
              className="w-full px-4 py-2.5 rounded-bento-sm border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-calm-primary outline-none"
            >
              {categorias.map(c => <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>)}
            </select>
            <textarea
              value={nuevoPost.contenido}
              onChange={(e) => setNuevoPost({ ...nuevoPost, contenido: e.target.value })}
              placeholder="Comparte tu experiencia, pregunta o consejo..."
              rows={4}
              required
              className="w-full px-4 py-3 rounded-bento-sm border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-calm-primary outline-none resize-none"
            />
            <div className="flex justify-end">
              <AuroraButton variant="primary" type="submit" disabled={guardando}>
                {guardando ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                {guardando ? 'Publicando' : 'Publicar'}
              </AuroraButton>
            </div>
          </form>
        </BentoCard>
      )}

      {cargando ? (
        <div className="flex justify-center py-12">
          <Loader2 className="w-8 h-8 animate-spin text-calm-primary" />
        </div>
      ) : posts.length === 0 ? (
        <BentoCard className="text-center py-12">
          <Users className="w-12 h-12 mx-auto mb-3 text-slate-400" />
          <p className="text-slate-500">Aun no hay publicaciones. Se el primero en compartir.</p>
        </BentoCard>
      ) : (
        <div className="space-y-4">
          {posts.map((post, i) => (
            <BentoCard key={post._id || i} delay={i * 0.05}>
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-calm-primary to-calm-accent flex items-center justify-center text-white font-bold">
                    {(post.autor?.nombre || 'U').charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p className="font-medium text-slate-800 dark:text-slate-100">{post.autor?.nombre || 'Anonimo'}</p>
                    <p className="text-xs text-slate-500">{new Date(post.fecha).toLocaleDateString('es-ES')}</p>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-medium bg-calm-primary/10 text-calm-primary capitalize">
                  {post.categoria || 'general'}
                </span>
              </div>

              <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-100 mb-2">{post.titulo}</h3>
              <p className="text-slate-600 dark:text-slate-400 whitespace-pre-wrap mb-4">{post.contenido}</p>

              <div className="flex items-center gap-4 pt-3 border-t border-slate-200 dark:border-slate-700">
                <button
                  onClick={() => handleLike(post._id)}
                  className="flex items-center gap-2 text-sm text-slate-500 hover:text-red-500 transition-colors"
                >
                  <Heart className={`w-4 h-4 ${post.liked ? 'fill-red-500 text-red-500' : ''}`} />
                  {post.likes || 0}
                </button>
                <button
                  onClick={() => setComentarioAbierto(comentarioAbierto === post._id ? null : post._id)}
                  className="flex items-center gap-2 text-sm text-slate-500 hover:text-calm-primary transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  {(post.comentarios || []).length} comentarios
                </button>
              </div>

              {comentarioAbierto === post._id && (
                <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-700 space-y-3">
                  {(post.comentarios || []).map((c, j) => (
                    <div key={j} className="flex gap-2">
                      <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-xs font-bold">
                        {(c.autor?.nombre || 'U').charAt(0).toUpperCase()}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-slate-700 dark:text-slate-300">{c.autor?.nombre || 'Anonimo'}</p>
                        <p className="text-sm text-slate-600 dark:text-slate-400">{c.contenido}</p>
                      </div>
                    </div>
                  ))}
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={comentarioAbierto === post._id ? nuevoComentario : ''}
                      onChange={(e) => setNuevoComentario(e.target.value)}
                      placeholder="Escribe un comentario..."
                      className="flex-1 px-3 py-2 rounded-bento-sm border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-calm-primary outline-none"
                    />
                    <AuroraButton variant="primary" className="py-2 px-4 text-sm" onClick={() => handleComentario(post._id)}>
                      <Send className="w-4 h-4" />
                    </AuroraButton>
                  </div>
                </div>
              )}
            </BentoCard>
          ))}
        </div>
      )}
    </div>
  );
}