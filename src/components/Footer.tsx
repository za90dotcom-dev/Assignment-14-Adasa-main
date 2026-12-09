import { Link } from 'react-router-dom';
import { getCategories, getSiteInfo } from '../lib/data';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const siteInfo = getSiteInfo();
  const categories = getCategories();

  const footerLinks = {
    explore: [
      { name: 'الرئيسية', path: '/' },
      { name: 'المدونة', path: '/blog' },
      { name: 'من نحن', path: '/about' }
    ],
    categories: categories.slice(0, 4).map((cat) => ({
      name: cat.name,
      path: `/blog?category=${encodeURIComponent(cat.name)}`
    })),
    legal: [
      { name: 'سياسة الخصوصية', path: '/privacy' },
      { name: 'شروط الخدمة', path: '/terms' }
    ]
  };

  const socialLinks = [
    { name: 'twitter', url: 'https://twitter.com/adasah', icon: 'fa-brands fa-x-twitter' },
    { name: 'github', url: 'https://github.com/adasah', icon: 'fa-brands fa-github' },
    { name: 'linkedin', url: 'https://linkedin.com/company/adasah', icon: 'fa-brands fa-linkedin-in' },
    { name: 'youtube', url: 'https://youtube.com/@adasah', icon: 'fa-brands fa-youtube' }
  ];

  const renderFooterColumn = (title: string, links: { name: string; path: string }[]) => (
    <div>
      <h3 className="text-white font-semibold mb-6 flex items-center gap-2">
        <span className="w-8 h-0.5 bg-gradient-to-r from-orange-500 to-yellow-500 rounded-full" />
        {title}
      </h3>
      <ul className="space-y-4">
        {links.map((link) => (
          <li key={link.path}>
            <Link
              to={link.path}
              className="text-sm text-neutral-500 hover:text-orange-500 transition-colors duration-300 flex items-center gap-2 group"
            >
              <i className="fa-solid fa-arrow-left text-xs opacity-0 -mr-4 group-hover:opacity-100 group-hover:mr-0 transition-all duration-300 text-orange-500" aria-hidden="true" />
              {link.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <footer className="relative bg-[#0a0a0a] text-neutral-300 overflow-hidden border-t border-[#262626]">
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-yellow-500/5 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-6 group">
              <div
                className="w-11 h-11 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center group-hover:scale-105 transition-all duration-300"
                style={{ boxShadow: '0 4px 20px rgba(249, 115, 22, 0.3)' }}
              >
                <span className="text-white font-bold text-xl">ع</span>
              </div>
              <span className="text-xl font-bold text-white">عدسة</span>
            </Link>
            <p className="text-sm text-neutral-500 mb-6 leading-relaxed">
              {siteInfo.description}
            </p>
            <div className="flex gap-2">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-[#161616] border border-[#262626] hover:bg-gradient-to-br hover:from-orange-500 hover:to-orange-600 hover:border-transparent rounded-xl flex items-center justify-center text-neutral-500 hover:text-white transition-all duration-300 hover:scale-110"
                  aria-label={social.name}
                >
                  <i className={`${social.icon} text-lg`} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {renderFooterColumn('استكشف', footerLinks.explore)}
          {renderFooterColumn('التصنيفات', footerLinks.categories)}

          <div>
            <h3 className="text-white font-semibold mb-6 flex items-center gap-2">
              <span className="w-8 h-0.5 bg-gradient-to-r from-orange-500 to-yellow-500 rounded-full" />
              ابقى على اطلاع
            </h3>
            <p className="text-sm text-neutral-500 mb-4">
              اشترك للحصول على أحدث المقالات والتحديثات.
            </p>
            <form className="space-y-3">
              <div className="relative">
                <input
                  type="email"
                  placeholder="أدخل بريدك الإلكتروني"
                  className="w-full px-4 py-3 bg-[#161616] border border-[#262626] rounded-xl text-sm text-white focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all duration-300 placeholder-neutral-600"
                />
              </div>
              <button type="submit" className="w-full btn-primary text-sm">
                اشترك
              </button>
            </form>
          </div>
        </div>
      </div>

      <div className="relative border-t border-[#262626]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-neutral-600">
              © {currentYear} عدسة. صنع بكل حب. جميع الحقوق محفوظة.
            </p>
            <div className="flex gap-6">
              {footerLinks.legal.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="text-sm text-neutral-600 hover:text-orange-500 transition-colors duration-300"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
