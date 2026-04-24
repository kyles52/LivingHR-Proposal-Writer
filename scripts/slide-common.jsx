// livingHR Proposal — Shared slide scaffolding
// Slide canvas: 1190 x 1684 px (portrait)

const SW = 1190;
const SH = 1684;

// ColorStrip — the PPT divider element (vertical at x=591, full height)
const VerticalStrip = ({ top = 583, height = 1191 }) => (
  <div
    style={{
      position: 'absolute',
      left: 591,
      top: top,
      width: 9,
      height: height,
      backgroundImage: "url('assets/color-strip.png')",
      backgroundSize: '9px 100%',
      backgroundRepeat: 'no-repeat',
    }}
  />
);

// BrandStrip — the signature livingHR rainbow color strip.
//
// Source asset (assets/color-strip.png) is 8×1101, a vertical stack of
// color bands. To render horizontally we display it at its intended
// horizontal dimensions (width × height) by rotating an <img> element
// that is pre-rotation sized (height × width).
const BrandStrip = ({ top, left = 0, width = 1190, height = 9, orientation = 'horizontal' }) => {
  if (orientation === 'vertical') {
    return (
      <img
        src="assets/color-strip.png"
        alt=""
        style={{
          position: 'absolute',
          left, top,
          width: height,   // vertical: thin width
          height: width,   // vertical: tall
          display: 'block',
        }}
      />
    );
  }
  // Horizontal: use <img> sized (height × width), rotated 90°,
  // anchored so it lands in the (width × height) visual box at (left, top).
  return (
    <div style={{
      position: 'absolute',
      left, top,
      width, height,
      overflow: 'hidden',
    }}>
      <img
        src="assets/color-strip.png"
        alt=""
        style={{
          display: 'block',
          width: height,
          height: width,
          transform: `translate(${width}px, 0) rotate(90deg)`,
          transformOrigin: 'top left',
        }}
      />
    </div>
  );
};

// Simpler: a horizontal color band made of the strip's colors side-by-side.
// Matches the rotated look on slide 1's middle divider.
const RainbowBand = ({ top, height = 9, left = 0, width = 1190 }) => (
  <BrandStrip top={top} height={height} left={left} width={width} orientation="horizontal" />
);

// PageFooter — appears on every content slide (3+)
const PageFooter = ({ pageNum }) => (
  <>
    <div style={{
      position: 'absolute',
      left: 119,
      top: 1543,
      fontFamily: "'DM Sans', system-ui, sans-serif",
      fontSize: 18,
      color: '#55565A',
      fontWeight: 400,
      letterSpacing: '0.01em',
    }}>
      livingHR Statement of Work
    </div>
    <div style={{
      position: 'absolute',
      right: 103,
      top: 1543,
      fontFamily: "'DM Sans', system-ui, sans-serif",
      fontSize: 18,
      color: '#55565A',
      fontWeight: 700,
    }}>
      {String(pageNum).padStart(2, '0')}
    </div>
  </>
);

// Slide frame — sets ivory background + consistent size
const SlideFrame = ({ bg = '#FFFCF7', children, style = {} }) => (
  <div style={{
    position: 'relative',
    width: SW,
    height: SH,
    background: bg,
    fontFamily: "'DM Sans', system-ui, sans-serif",
    color: '#142D4F',
    overflow: 'hidden',
    ...style,
  }}>
    {children}
  </div>
);

// Editable text — shows current tweak value; falls back to placeholder styling
const Editable = ({ value, placeholder, style = {} }) => {
  const isPlaceholder = !value || value === placeholder || value.startsWith('Add ') || value.startsWith('Enter ');
  return (
    <span style={{
      color: isPlaceholder ? '#737373' : 'inherit',
      fontStyle: isPlaceholder ? 'normal' : 'inherit',
      ...style,
    }}>{value || placeholder}</span>
  );
};

Object.assign(window, { SW, SH, VerticalStrip, BrandStrip, RainbowBand, PageFooter, SlideFrame, Editable });
