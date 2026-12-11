import { ArrowUpRight, Maximize2, Play, X } from 'lucide-react';
import { useRef, useState } from 'react';
import { SERVICE_CATEGORIES } from '../../data/servicesData';

const samples = [
  {
    id: 'image',
    serviceId: 'tri-tue-nhan-tao-ai',
    category: 'Thiết kế ảnh với AI',
    title: 'Bài đăng ra mắt trà đào',
    description: 'Ảnh sản phẩm với phông nền tạo bằng AI, kết hợp bố cục và chữ chỉnh tay.',
    prompt: 'Mình muốn thiết kế ảnh cho… Mình đang có… Ảnh sẽ dùng để đăng…',
    viewLabel: 'Xem thiết kế',
  },
  {
    id: 'video',
    serviceId: 'san-xuat-chinh-sua-video',
    category: 'Dựng video ngắn',
    title: 'Video giới thiệu món mới',
    description: 'Video dọc giới thiệu món, có chuyển cảnh và chữ để xem trên điện thoại.',
    prompt: 'Mình muốn dựng video về… Mình đang có các ảnh hoặc clip… Dự định đăng lên…',
    viewLabel: 'Phát video',
  },
  {
    id: 'website',
    serviceId: 'website-va-lap-trinh',
    category: 'Thiết kế website',
    title: 'Website giới thiệu quán trà',
    description: 'Trang dành cho điện thoại, có menu, giờ mở cửa và luồng nhắn tin thử.',
    prompt: 'Mình muốn làm website cho… Khách cần xem hoặc thực hiện được… Mình đã có nội dung…',
    viewLabel: 'Mở website',
  },
] as const;

const demoUrl = '/mau/quan-tra.html';

function SampleArtwork({ kind }: { kind: typeof samples[number]['id'] }) {
  if (kind === 'image') {
    return (
      <div className="sample-art sample-art-image">
        <img src="/mau/tra-dao.webp" width="887" height="887" alt="" fetchPriority="high" />
        <div className="sample-poster-copy">
          <span>Hiên Trà</span>
          <strong>Trà đào<br />Ô long</strong>
          <small>Mát dịu vị đào.</small>
        </div>
      </div>
    );
  }

  if (kind === 'video') {
    return (
      <div className="sample-art sample-art-video">
        <img src="/mau/tra-roi.webp" width="887" height="887" alt="" />
        <span className="sample-play"><Play size={25} fill="currentColor" aria-hidden="true" /></span>
        <span className="sample-video-label">Video dọc · 9:16</span>
      </div>
    );
  }

  return (
    <div className="sample-art sample-art-website" aria-hidden="true">
      <div className="sample-browser">
        <div className="sample-browser-bar"><i /><i /><i /></div>
        <div className="sample-browser-body">
          <div><small>HIÊN TRÀ</small><strong>Ghé hiên,<br />uống trà.</strong><span>Xem menu ↗</span></div>
          <img src="/mau/tra-dao.webp" width="887" height="887" alt="" />
        </div>
      </div>
    </div>
  );
}

export function FeaturedSamplesSection({ onSelectService }: {
  onSelectService: (serviceTitle: string, promptHint?: string) => void;
}) {
  const [activeSample, setActiveSample] = useState<typeof samples[number] | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  function openPreview(sample: typeof samples[number]) {
    setActiveSample(sample);
    dialog.current?.showModal();
  }

  function requestSimilar(sample: typeof samples[number]) {
    dialog.current?.close();
    const service = SERVICE_CATEGORIES.find((item) => item.id === sample.serviceId);
    if (service) onSelectService(service.title, sample.prompt);
  }

  return (
    <section id="san-pham" aria-labelledby="featured-heading" className="home-featured">
      <div className="home-shell">
        <div className="sample-heading">
          <h2 id="featured-heading">Sản phẩm mẫu</h2>
          <p>Ba cách làm nội dung cho Hiên Trà, một quán trà giả lập.</p>
        </div>
        <div className="sample-grid">
          {samples.map((sample) => (
            <article className="sample-card" key={sample.id}>
              <SampleArtwork kind={sample.id} />
              <div className="sample-card-body">
                <p className="home-kicker">{sample.category}</p>
                <h3>{sample.title}</h3>
                <p className="sample-description">{sample.description}</p>
                <div className="sample-actions">
                  {sample.id === 'website' ? (
                    <a className="home-button" href={demoUrl} target="_blank" rel="noreferrer">
                      {sample.viewLabel} <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                  ) : (
                    <button className="home-button" type="button" onClick={() => openPreview(sample)}>
                      {sample.viewLabel} {sample.id === 'video' ? <Play size={15} aria-hidden="true" /> : <Maximize2 size={15} aria-hidden="true" />}
                    </button>
                  )}
                  <button className="home-link" type="button" onClick={() => requestSimilar(sample)} aria-label={`Gửi yêu cầu tương tự: ${sample.title}`}>
                    Gửi yêu cầu tương tự <ArrowUpRight size={15} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <dialog ref={dialog} className="sample-dialog" aria-labelledby="sample-dialog-title" onClose={() => setActiveSample(null)}>
        {activeSample && (
          <div className="sample-dialog-body">
            <div className="sample-dialog-header">
              <h2 id="sample-dialog-title">{activeSample.title}</h2>
              <button type="button" className="sample-close" aria-label="Đóng bản xem mẫu" onClick={() => dialog.current?.close()}>
                <X size={21} aria-hidden="true" />
              </button>
            </div>
            {activeSample.id === 'video' ? (
              <video controls autoPlay playsInline preload="metadata" poster="/mau/tra-roi.webp" src="/mau/hien-tra.mp4" aria-label="Video dọc giới thiệu trà đào Hiên Trà" />
            ) : (
              <SampleArtwork kind="image" />
            )}
            <p>{activeSample.description}</p>
            <button className="home-button" type="button" onClick={() => requestSimilar(activeSample)}>Gửi yêu cầu tương tự <ArrowUpRight size={16} aria-hidden="true" /></button>
          </div>
        )}
      </dialog>
    </section>
  );
}
