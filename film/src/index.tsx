import React, { CSSProperties, ReactNode } from 'react';
import {
  AbsoluteFill,
  Composition,
  Easing,
  Img,
  interpolate,
  registerRoot,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import chapters from './chapters.json';

const English = React.createContext(false);
type Film = keyof typeof chapters;
const ink = '#292126',
  paper = '#FAF0E4',
  red = '#7D2534',
  orange = '#E64D35';
const mono = 'Menlo, Consolas, monospace';
const shadow = '0 26px 54px #2d15182e, 0 3px 6px #2d15181a';
const center: CSSProperties = { display: 'flex', justifyContent: 'center', alignItems: 'center' };
const white: CSSProperties = { background: '#fffcf6', boxShadow: shadow, borderRadius: 26 };
const asset = (name: string) => staticFile(name);
const ease = (frame: number, at = 0, n = 20) =>
  interpolate(frame, [at, at + n], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.22, 0.85, 0.22, 1),
  });
function Pop({ children, at = 0, style }: { children: ReactNode; at?: number; style?: CSSProperties }) {
  const f = useCurrentFrame(),
    { fps } = useVideoConfig();
  const s = spring({ frame: f - at, fps, config: { damping: 17, stiffness: 145 } });
  return (
    <div
      style={{
        opacity: ease(f, at, 9),
        transform: 'translateY(' + 50 * (1 - s) + 'px) scale(' + (0.94 + 0.06 * s) + ')',
        ...style,
      }}
    >
      {children}
    </div>
  );
}
function Photo({ i, size = 400 }: { i: number; size?: number }) {
  return (
    <div style={{ width: size, height: size, position: 'relative', overflow: 'hidden' }}>
      <Img
        src={asset('travel.webp')}
        style={{
          position: 'absolute',
          width: '202%',
          left: i % 2 ? '-101%' : '0',
          top: i > 1 ? '-101%' : '0',
        }}
      />
    </div>
  );
}
function Folder() {
  return (
    <div style={{ position: 'relative', filter: 'drop-shadow(0 30px 26px #2b101a36)' }}>
      <Img src={asset('folder.webp')} width={930} />
      <Img src={asset('n.svg')} style={{ position: 'absolute', width: 220, left: 355, top: 347 }} />
    </div>
  );
}
function Title({ main, small }: { main: ReactNode; small?: ReactNode }) {
  return (
    <div>
      <Pop style={{ fontSize: 92, fontWeight: 750, lineHeight: 1.24, letterSpacing: -3 }}>{main}</Pop>
      {small && (
        <Pop at={9} style={{ fontSize: 41, marginTop: 26, lineHeight: 1.5 }}>
          {small}
        </Pop>
      )}
    </div>
  );
}
function Split({ main, small, children }: { main: ReactNode; small: ReactNode; children: ReactNode }) {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ ...center, padding: '65px 136px 0', flexDirection: 'row' }}>
      <div style={{ width: 802 }}>
        <Title main={main} small={small} />
      </div>
      <div style={{ ...center, flex: 1, transform: 'scale(' + (0.975 + 0.00023 * f) + ')' }}>
        {children}
      </div>
    </AbsoluteFill>
  );
}
function End({ text, sub }: { text: string; sub: string }) {
  return (
    <AbsoluteFill style={{ ...center, background: red, color: paper }}>
      <Pop>
        <Img src={asset('wordmark-dark.svg')} width={540} />
      </Pop>
      <Pop at={7} style={{ fontWeight: 650, fontSize: 72, marginTop: 48 }}>
        {text}
      </Pop>
      <Pop at={13} style={{ fontSize: 37, marginTop: 35 }}>
        {sub}
      </Pop>
    </AbsoluteFill>
  );
}
function Fan() {
  const f = useCurrentFrame();
  return (
    <div style={{ position: 'relative', width: 790, height: 590 }}>
      {[2, 3, 1, 0].map((i, j) => {
        const a = ease(f, 4 + j * 4, 32);
        return (
          <div
            key={i}
            style={{
              ...white,
              padding: '18px 18px 60px',
              borderRadius: 9,
              position: 'absolute',
              left: 164 + (j - 1.5) * 110 * a,
              top: 30 + Math.abs(j - 1.5) * 46 * a,
              opacity: ease(f, j * 3, 7),
              transform: 'rotate(' + (j - 1.5) * 13 * a + 'deg)',
            }}
          >
            <Photo i={i} size={425} />
          </div>
        );
      })}
    </div>
  );
}
function AppIcons({ both, cli }: { both?: boolean; cli?: boolean }) {
  const icon = (terminal: boolean, angle: number, at: number) => (
    <Pop at={at}>
      <div
        style={{
          ...white,
          ...center,
          width: both ? 310 : 385,
          height: both ? 310 : 385,
          borderRadius: 76,
          background: terminal ? ink : '#fffaf4',
          transform: 'rotate(' + angle + 'deg)',
        }}
      >
        {terminal ? (
          <b style={{ font: 'bold 158px ' + mono, color: paper }}>
            ›<span style={{ color: orange }}>_</span>
          </b>
        ) : (
          <Img width={both ? 205 : 265} height={both ? 205 : 265} src={asset('obsidian-color.svg')} />
        )}
      </div>
    </Pop>
  );
  return (
    <div style={center}>
      {!cli && icon(false, -8, 0)}
      {(both || cli) && icon(true, 8, 7)}
    </div>
  );
}
function Concept({ n }: { n: number }) {
  const en = React.useContext(English);
  if (n === 0)
    return (
      <Split
        main={
          en ? (
            <>
              Leave images
              <br />
              to NotePic.
            </>
          ) : (
            <>
              图片管理，
              <br />
              交给 NotePic
            </>
          )
        }
        small={en ? 'From your first note to your next post.' : '从写下第一篇笔记开始。'}
      >
        <Fan />
      </Split>
    );
  if (n === 1)
    return (
      <Split
        main={
          en ? (
            <>
              Local files.
              <br />
              Cloud storage.
            </>
          ) : (
            <>
              放在本地，
              <br />
              也能发到云端。
            </>
          )
        }
        small={
          en ? (
            <>
              Save linked images locally.
              <br />
              Upload to your own bucket and update links in one go.
            </>
          ) : (
            <>
              外链图片存一份副本。
              <br />
              上传到自己的图床，自动换链。
            </>
          )
        }
      >
        <Pop>
          <Folder />
        </Pop>
      </Split>
    );
  if (n === 2)
    return (
      <AbsoluteFill style={{ ...center, color: paper, background: ink }}>
        <Title main={en ? 'Photos, screenshots, animations.' : '照片、截图、动图，都能用。'} />
        <div style={{ ...center, gap: 19, margin: '88px 0 32px' }}>
          {['JPEG', 'PNG', 'WebP', 'GIF', 'SVG', 'AVIF', 'BMP', 'TIFF', 'ICO'].map((s, i) => (
            <Pop key={s} at={8 + i * 4}>
              <div
                style={{
                  borderRadius: 18,
                  background: i < 3 ? red : '#49383e',
                  padding: '35px 29px',
                  font: 'bold 46px ' + mono,
                }}
              >
                {s}
              </div>
            </Pop>
          ))}
        </div>
        <Pop at={24} style={{ fontSize: 42, marginTop: 34 }}>
          {en
            ? 'Compress JPEG, PNG and WebP. Keep GIF and SVG files intact.'
            : 'JPEG、PNG、WebP 按需压缩，GIF 和 SVG 保留原样。'}
        </Pop>
      </AbsoluteFill>
    );
  if (n === 3)
    return (
      <Split
        main={
          en ? (
            <>
              Edit in a note.
              <br />
              Ship with CLI.
            </>
          ) : (
            <>
              在笔记里整理，
              <br />
              在终端里发布。
            </>
          )
        }
        small={
          en ? (
            <>
              Obsidian for desktop · NotePic CLI
              <br />
              Markdown, MDX and HTML
            </>
          ) : (
            <>
              Obsidian 桌面插件 · NotePic CLI
              <br />
              支持 Markdown、MDX 和 HTML
            </>
          )
        }
      >
        <AppIcons both />
      </Split>
    );
  return (
    <End text={en ? 'Leave images to NotePic.' : '图片管理，交给 NotePic'} sub="luhuidev.com/NotePic/" />
  );
}
function Note({ paste = false }: { paste?: boolean }) {
  const en = React.useContext(English);
  const f = useCurrentFrame();
  const change = ease(f, 33, 22),
    align = ease(f, 82, 24);
  const size = paste ? 360 : 580 - change * 195;
  return (
    <div style={{ ...white, width: 745, padding: 50, color: ink }}>
      <div style={{ fontSize: 47, fontWeight: 700, marginBottom: 32 }}>
        {en ? 'Alpine journal' : '山间旅行日记'}
      </div>
      <div
        style={{
          overflow: 'hidden',
          height: 365,
          marginLeft: paste ? 0 : ((645 - size) / 2) * align,
          opacity: paste ? ease(f, 14, 10) : 1,
        }}
      >
        <Photo i={0} size={size} />
      </div>
      <Pop at={16} style={{ fontSize: 30, marginTop: 27, color: red, fontFamily: mono }}>
        {paste
          ? f < 46
            ? en
              ? 'Uploading…'
              : '正在上传…'
            : '![](https://cdn.example.org/…)'
          : en
            ? f < 41
              ? '![[peak.jpg]]'
              : '![[peak.jpg|480]]'
            : f < 41
              ? '![[山峰.jpg]]'
              : '![[山峰.jpg|480]]'}
      </Pop>
      <div style={{ display: 'flex', gap: 24, marginTop: 33, fontSize: 31 }}>
        {(en
          ? paste
            ? ['Auto-upload on paste']
            : ['Width 480 px', 'Center']
          : paste
            ? ['粘贴图片时自动上传']
            : ['宽度 480 px', '居中']
        ).map((s, i) => (
          <div
            key={s}
            style={{
              borderRadius: 12,
              padding: '10px 20px',
              color: 'white',
              background: paste || f > 32 + i * 50 ? '#805beb' : '#99939a',
            }}
          >
            {paste ? '✓ ' : ''}
            {s}
          </div>
        ))}
      </div>
    </div>
  );
}
function Obsidian({ n }: { n: number }) {
  const en = React.useContext(English);
  const f = useCurrentFrame();
  if (n === 0)
    return (
      <Split
        main={
          <>
            NotePic
            <br />
            for Obsidian
          </>
        }
        small={en ? 'Manage images right where you write.' : '在写作的地方，管好每一张图。'}
      >
        <AppIcons />
      </Split>
    );
  if (n === 1)
    return (
      <Split
        main={
          en ? (
            <>
              Too wide?
              <br />
              Resize it.
            </>
          ) : (
            <>
              太宽了？
              <br />
              缩小，再居中。
            </>
          )
        }
        small={
          en ? (
            <>Hover in Live Preview to set a width. Put the image on its own line to center it.</>
          ) : (
            <>
              实时预览中，悬停打开工具栏。
              <br />
              单独一行的图片还能调整对齐。
            </>
          )
        }
      >
        <Pop>
          <Note />
        </Pop>
      </Split>
    );
  if (n === 4)
    return (
      <Split
        main={
          en ? (
            <>
              Paste to
              <br />
              upload.
            </>
          ) : (
            <>
              经常贴截图？
              <br />
              打开自动上传。
            </>
          )
        }
        small={
          en ? (
            <>Connect a bucket and turn on auto-upload. Paste a screenshot to insert a link.</>
          ) : (
            <>
              先连接存储桶，再开启这个选项。
              <br />
              粘贴成功后，笔记直接插入外链。
            </>
          )
        }
      >
        <Pop>
          <Note paste />
        </Pop>
      </Split>
    );
  if (n === 6)
    return (
      <End
        text={en ? 'Open NotePic in Obsidian' : '在 Obsidian 里打开 NotePic'}
        sub={
          en
            ? 'Desktop 1.8.7+   /   Community plugins → Browse → NotePic'
            : '桌面版 1.8.7+   /   第三方插件 → 浏览 → 搜索 NotePic'
        }
      />
    );
  const assets = n === 5,
    upload = n === 3;
  const main = en ? (
    assets ? (
      <>
        Check before
        <br />
        you clean.
      </>
    ) : upload ? (
      <>
        Ready to
        <br />
        publish?
      </>
    ) : (
      <>
        Keep a<br />
        local copy.
      </>
    )
  ) : assets ? (
    <>
      清理前，
      <br />
      先看看谁在用。
    </>
  ) : upload ? (
    <>
      准备发博客？
      <br />
      一次换好链接。
    </>
  ) : (
    <>
      外链还在时，
      <br />
      先存一份副本。
    </>
  );
  const desc = en ? (
    assets ? (
      <>Check references in notes, Canvas and Bases. Verify external uses before deleting.</>
    ) : upload ? (
      <>
        Upload selected images and update their links. Uncheck “Also delete local files” to keep the
        originals.
      </>
    ) : (
      <>Select images in the current note. Click Download and pick a folder. Links stay unchanged.</>
    )
  ) : assets ? (
    <>
      检查笔记、白板和数据库的引用。
      <br />
      再核对库外用途，确认后清理。
    </>
  ) : upload ? (
    <>
      选中本地配图，上传到自己的桶。
      <br />
      想保留原图，记得取消勾选
      <br />
      「同时删除本地文件」。
    </>
  ) : (
    <>
      在当前笔记中选好图片，
      <br />
      点下载，选一个文件夹。
      <br />
      原文链接保持不变。
    </>
  );
  const x = assets ? 18 : en ? (upload ? 72 : 89) : upload ? 71 : 80;
  const y = assets ? 7 : 95;
  return (
    <Split main={main} small={desc}>
      <Pop>
        <div style={{ position: 'relative' }}>
          <Img
            src={asset((assets ? 'vault-cleanup' : 'current-note-upload') + (en ? '-en' : '') + '.webp')}
            style={{ display: 'block', height: assets || !en ? 856 : 760, ...white }}
          />
          <div
            style={{
              position: 'absolute',
              left: x + '%',
              top: y + '%',
              width: 72,
              height: 72,
              borderRadius: '50%',
              border: '6px solid ' + orange,
              transform: 'translate(-50%,-50%) scale(' + (1 + 0.14 * Math.sin(f * 0.14)) + ')',
              opacity: ease(f, 30),
            }}
          />
          <svg
            width={54}
            height={65}
            viewBox="0 0 54 65"
            style={{
              position: 'absolute',
              left: x + 20 * (1 - ease(f, 7, 29)) + '%',
              top: y + (assets ? 27 : -24) * (1 - ease(f, 7, 29)) + '%',
              opacity: ease(f, 8),
              transform: 'scale(' + (1 - 0.22 * (ease(f, 36, 5) - ease(f, 41, 6))) + ')',
            }}
          >
            <path
              d="M5 5L45 34L26 36L18 54Z"
              stroke="white"
              strokeWidth="4"
              strokeLinejoin="round"
              fill={ink}
            />
          </svg>
          <div
            style={{
              position: 'absolute',
              right: en && !assets ? -18 : -92,
              top: assets ? '15%' : '72%',
              borderRadius: 16,
              background: red,
              color: paper,
              fontSize: 38,
              padding: '16px 34px',
              boxShadow: shadow,
              opacity: ease(f, 24),
            }}
          >
            {en
              ? assets
                ? 'Unreferenced'
                : upload
                  ? '↑ Upload'
                  : '↓ Download'
              : assets
                ? '未被引用'
                : upload
                  ? '↑ 上传'
                  : '↓ 下载'}
          </div>
        </div>
      </Pop>
    </Split>
  );
}
type Step = { title: string; body: string; command: string; lines: string[] };
const steps: Step[] = [
  {
    title: '从一条帮助命令开始',
    body: '用 config 设置帮助语言，用 help 查看每条命令的参数。',
    command: 'notepic help',
    lines: [
      'upload (up, u)          上传图片并改写文档中的图片链接。',
      'test-connection (test)  在存储桶中写入、检查并删除 1 字节的测试对象。',
      'config                  查看或设置帮助语言。',
      'help                    查看全局帮助或指定命令的帮助。',
    ],
  },
  {
    title: '先在本地跑一遍',
    body: '用示例配置预览链接。无需密钥，不上传，也不写文件。',
    command: 'notepic up travel.md --env-file .env --dry-run',
    lines: [
      '✓ ./travel.webp',
      '  590.4 KB → 307.2 KB  (-48%)',
      '  https://cdn.example.org/925d875a464186b392a32ada.webp',
      'Dry run — local preview only. No network or file writes.',
    ],
  },
  {
    title: '测试连接，再上传',
    body: '加入密钥后测试读写。正式上传时，默认生成 travel.oss.md，保留原稿。',
    command: 'notepic test --env-file .env',
    lines: [
      '# 测试会写入临时对象，并尝试删除。',
      '',
      '# 通过后，执行上传命令。',
      '$ notepic upload travel.md --env-file .env',
    ],
  },
  {
    title: '把上传接入发布脚本',
    body: '用 --stdout 输出改写后的文档。检查退出码后，再发布副本。',
    command: 'notepic u travel.md --env-file .env --stdout > post.md',
    lines: [
      '# 常用选项',
      '-q 80              设置压缩质量',
      '--process-remote   同时处理外链图片',
      '--no-compress      上传原始文件',
    ],
  },
];
const englishSteps: Step[] = [
  {
    title: 'Start with help',
    body: 'Set the help language with config. Use help to explore any command.',
    command: steps[0].command,
    lines: [
      'upload (up, u)          Upload images and rewrite image links.',
      'test-connection (test)  Write, check and delete a 1-byte test object.',
      'config                  Get or set the help language.',
      'help                    Explore a command or alias.',
    ],
  },
  {
    ...steps[1],
    title: 'Preview the links offline',
    body: 'Try a sample configuration. No keys, uploads or file writes.',
  },
  {
    title: 'Test, then upload',
    body: 'Add your keys, test the bucket, then upload. The result goes to travel.oss.md.',
    command: steps[2].command,
    lines: [
      '# Write, check and remove a temporary object.',
      '',
      '# Once connected, upload the images.',
      '$ notepic upload travel.md --env-file .env',
    ],
  },
  {
    title: 'Script your publishing workflow',
    body: 'Send the document to stdout. Check the exit code before publishing the copy.',
    command: steps[3].command,
    lines: [
      '# Options',
      '-q 80              Set compression quality',
      '--process-remote   Include linked images',
      '--no-compress      Upload original files',
    ],
  },
];
function CLI({ n }: { n: number }) {
  const en = React.useContext(English);
  const f = useCurrentFrame();
  if (n === 0)
    return (
      <Split
        main="NotePic CLI"
        small={
          en ? (
            <>
              From a single Markdown post to a publishing script.
              <br />
              Works with MDX and HTML too.
            </>
          ) : (
            <>
              从一篇 Markdown 到整套发布脚本。
              <br />
              同样支持 MDX 和 HTML。
            </>
          )
        }
      >
        <AppIcons cli />
      </Split>
    );
  if (n === 5) return <End text="NotePic CLI" sub="github.com/Luhui-Dev/NotePic-CLI" />;
  const { command, title, body, lines } = (en ? englishSteps : steps)[n - 1];
  const typed = Math.floor(Math.min(1, Math.max(0, (f - 9) / 32)) * command.length);
  return (
    <AbsoluteFill style={{ ...center }}>
      <div style={{ width: 1570, marginTop: 88 }}>
        <Title main={title} small={body} />
        <Pop at={4} style={{ marginTop: 64 }}>
          <div
            style={{
              ...white,
              padding: '45px 59px',
              background: ink,
              color: paper,
              height: 482,
              font: '38px/1.75 ' + mono,
            }}
          >
            <div style={{ fontSize: 30, marginBottom: 22, letterSpacing: 5, color: orange }}>● ● ●</div>
            <div style={{ whiteSpace: 'pre' }}>
              <b style={{ color: '#ff806b' }}>$ </b>
              {command.slice(0, typed)}
              {f < 47 ? '▍' : ''}
            </div>
            {lines.map((line, i) => (
              <div
                key={i}
                style={{
                  whiteSpace: 'pre',
                  height: 62,
                  color: line.startsWith('$') ? '#ff9b80' : '#e3d6c7',
                  opacity: ease(f, 44 + 8 * i, 8),
                  fontSize: 34,
                }}
              >
                {line}
              </div>
            ))}
          </div>
        </Pop>
      </div>
    </AbsoluteFill>
  );
}
function Shot({ id, n }: { id: Film; n: number }) {
  const f = useCurrentFrame();
  const Scene = { Concept, Obsidian, CLI }[id];
  const last = n === chapters[id].length - 1;
  const dark = last || (id === 'Concept' && n === 2);
  return (
    <AbsoluteFill
      style={{
        background: paper,
        color: ink,
        fontFamily: 'Avenir Next, PingFang SC, Microsoft YaHei, sans-serif',
      }}
    >
      <Scene n={n} />
      {!last && (
        <>
          <Img
            src={asset('header-' + (dark ? 'dark' : 'light') + '-320x96.png')}
            width={244}
            style={{ position: 'absolute', left: 111, top: 58 }}
          />
          <div
            style={{
              position: 'absolute',
              right: 130,
              top: 74,
              font: '28px ' + mono,
              color: dark ? paper : red,
            }}
          >
            {id === 'Concept' ? 'NotePic' : id}　/　0{n + 1}
          </div>
        </>
      )}
      {n > 0 && f < 13 && (
        <AbsoluteFill
          style={{ background: orange, transform: 'translateX(' + -100 * ease(f + 1, 0, 12) + '%)' }}
        />
      )}
    </AbsoluteFill>
  );
}
const fps = 30;
const FilmReel = ({ id, en }: { id: Film; en: boolean }) => (
  <English.Provider value={en}>
    {chapters[id].map((seconds, i) => (
      <Sequence
        key={i}
        durationInFrames={fps * seconds}
        from={fps * chapters[id].slice(0, i).reduce((a, b) => a + b, 0)}
      >
        <Shot id={id} n={i} />
      </Sequence>
    ))}
  </English.Provider>
);
function Root() {
  return (
    <>
      {(Object.keys(chapters) as Film[]).flatMap((id) =>
        [true, false].map((en) => (
          <Composition
            id={id + (en ? '-en' : '')}
            key={id + en}
            width={1920}
            height={1080}
            fps={fps}
            durationInFrames={fps * chapters[id].reduce((a, b) => a + b, 0)}
            component={FilmReel}
            defaultProps={{ id, en }}
          />
        )),
      )}
    </>
  );
}
registerRoot(Root);
