let ctx;
let canvas
document.addEventListener('DOMContentLoaded', () => {
  const input = document.getElementById('inputText');  // IDをHTMLと合わせる
  canvas = document.getElementById('previewCanvas');
  ctx = canvas.getContext('2d');
  const downloadBtn = document.getElementById('downloadPng');
  const downloadSvgBtn = document.getElementById('downloadSvg');

  const fontColorInput = document.getElementById('fontColor');
  const fontWeightInput = document.getElementById('fontWeight');
  const strokeColorInput = document.getElementById('strokeColor');
  const strokeWidthInput = document.getElementById('strokeWidth');

  const shadowToggle = document.getElementById('shadowToggle');
  const shadowOptions = document.getElementById('shadowOptions');

  const fonts = [
    { name: 'DotGothic16', displayName: 'DotGothic16', isJp: true },
    { name: 'Kaisei Decol', displayName: 'Kaisei Decol', isJp: true },
    { name: 'Kaisei Opti', displayName: 'Kaisei Opti', isJp: true },
    { name: 'Kaisei Tokumin', displayName: 'Kaisei Tokumin', isJp: true },
    { name: 'Kosugi', displayName: 'Kosugi', isJp: true },
    { name: 'Kosugi Maru', displayName: 'Kosugi Maru', isJp: true },
    { name: 'M PLUS 1p', displayName: 'M PLUS 1p', isJp: true },
    { name: 'M PLUS Rounded 1c', displayName: 'M PLUS Rounded 1c', isJp: true },
    { name: 'New Tegomin', displayName: 'New Tegomin', isJp: true },
    { name: 'Noto Sans JP', displayName: 'Noto Sans JP', isJp: true },
    { name: 'Noto Serif JP', displayName: 'Noto Serif JP', isJp: true },
    { name: 'Reggae One', displayName: 'Reggae One', isJp: true },
    { name: 'RocknRoll One', displayName: 'RocknRoll One', isJp: true },
    { name: 'Sawarabi Gothic', displayName: 'Sawarabi Gothic', isJp: true },
    { name: 'Sawarabi Mincho', displayName: 'Sawarabi Mincho', isJp: true },
    { name: 'Shippori Mincho', displayName: 'Shippori Mincho', isJp: true },
    { name: 'Shippori Mincho B1', displayName: 'Shippori Mincho B1', isJp: true },
    { name: 'Stick', displayName: 'Stick', isJp: true },
    { name: 'Yomogi', displayName: 'Yomogi', isJp: true },
    { name: 'Zen Antique', displayName: 'Zen Antique', isJp: true },
    { name: 'Zen Antique Soft', displayName: 'Zen Antique Soft', isJp: true },
    { name: 'Zen Kaku Gothic Antique', displayName: 'Zen Kaku Gothic Antique', isJp: true },
    { name: 'Zen Kaku Gothic New', displayName: 'Zen Kaku Gothic New', isJp: true },
    { name: 'Zen Kurenaido', displayName: 'Zen Kurenaido', isJp: true },
    { name: 'Zen Maru Gothic', displayName: 'Zen Maru Gothic', isJp: true },
    { name: 'Zen Old Mincho', displayName: 'Zen Old Mincho', isJp: true },
    { name: 'Anton', displayName: 'Anton' , isJp: false},
    { name: 'Bebas Neue', displayName: 'Bebas Neue' , isJp: false},
    { name: 'Comic Neue', displayName: 'Comic Neue' , isJp: false},
    { name: 'Dancing Script', displayName: 'Dancing Script' , isJp: false},
    { name: 'Great Vibes', displayName: 'Great Vibes' , isJp: false},
    { name: 'Indie Flower', displayName: 'Indie Flower' , isJp: false},
    { name: 'Kaisei Decol', displayName: 'Kaisei Decol' , isJp: false},
    { name: 'Montserrat', displayName: 'Montserrat' , isJp: false},
    { name: 'Open Sans', displayName: 'Open Sans' , isJp: false},
    { name: 'Oswald', displayName: 'Oswald' , isJp: false},
    { name: 'Permanent Marker', displayName: 'Permanent Maker' , isJp: false},
    { name: 'Playfair Display', displayName: 'Playfair Display' , isJp: false},
    { name: 'Raleway', displayName: 'Raleway' , isJp: false},
    { name: 'Rock Salt', displayName: 'Rock Salt' , isJp: false},
    { name: 'Roboto', displayName: 'Roboto' , isJp: false},
    { name: 'Satisfy', displayName: 'Satisfy' , isJp: false},
  ];

  [
    'lightColor',
    'strokeWidth', // 発光強さもここ
    'shadowColor',
    'shadowBlur',
    'shadowOffsetX',
    'shadowOffsetY'
  ].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('input', () => {
        drawText();
        updateSampleText();
      });
    }
  });

  const jpContainer = document.getElementById('jpFontsContainer');
  const nonJpContainer = document.getElementById('nonJpFontsContainer');

  function getSelectedFont() {
    const checked = document.querySelector('input[name="fontSelect"]:checked');
    return checked ? checked.value : 'sans-serif';
  }

  function getFontColor() {
    return fontColorInput.value || '#333333';
  }

  function getFontWeight() {
    let w = parseInt(fontWeightInput.value);
    if (isNaN(w) || w < 10) return 10;
    if (w > 900) return 900;
    // 100刻みで丸める（例: 350 → 300）
    return Math.round(w / 10) * 10;
  }

  function getStrokeColor() {
    return strokeColorInput.value || '#ff0000';
  }

  function getStrokeWidth() {
    let w = parseInt(strokeWidthInput.value);
    if (isNaN(w) || w < 0) return 0;
    if (w > 10) return 10;
    return w;
  }

function drawText(ctxParam = ctx, centerX = false, centerY = false) {
  if (!ctxParam || !canvas) {
    console.warn('drawText: ctxParam または canvas が未定義です');
    return;
  }
  // 描画対象のコンテキスト
  const drawCtx = ctxParam;

  drawCtx.clearRect(0, 0, canvas.width, canvas.height);
  const font = getSelectedFont();
  const weight = getFontWeight();
  const color = getFontColor();
  const strokeColor = getStrokeColor();
  const strokeWidth = getStrokeWidth();
  const text = input.value || '';

  const lightColor = document.getElementById('lightColor')?.value || '#ff0000';
  const glowStrength = parseInt(document.getElementById('strokeWidth')?.value) || 0;

  drawCtx.shadowColor = lightColor;
  drawCtx.shadowBlur = glowStrength;
  drawCtx.shadowOffsetX = 0;
  drawCtx.shadowOffsetY = 0;

  drawCtx.lineWidth = strokeWidth;
  drawCtx.strokeStyle = strokeColor;
  drawCtx.fillStyle = color;
  drawCtx.font = `${weight} 48px '${font}'`;

  // 文字幅を取得
  const textMetrics = drawCtx.measureText(text);
  const textWidth = textMetrics.width;

  // X座標
  let x = 50;
  if (centerX) {
    x = (canvas.width / 2) - (textWidth / 2);
  }

  // Y座標（基準の高さ）
  let y = 100;
  if (centerY) {
    // フォントサイズ 48px + baseline調整
    // canvasのtextBaselineはデフォルト 'alphabetic' なので調整します
    // だいたい中央にしたいなら fontSizeの半分を足す感じで調整
    y = canvas.height / 2 + 48 / 2;
  }

  if (strokeWidth > 0) {
    drawCtx.strokeText(text, x, y);
  }
  drawCtx.fillText(text, x, y);

  const shadowToggle = document.getElementById('shadowToggle');
  if (shadowToggle?.checked) {
    const shadowColor = document.getElementById('shadowColor')?.value || '#000000';
    const shadowBlur = parseInt(document.getElementById('shadowBlur')?.value) || 0;
    const shadowOffsetX = parseInt(document.getElementById('shadowOffsetX')?.value) || 0;
    const shadowOffsetY = parseInt(document.getElementById('shadowOffsetY')?.value) || 0;

    drawCtx.shadowColor = shadowColor;
    drawCtx.shadowBlur = shadowBlur;
    drawCtx.shadowOffsetX = shadowOffsetX;
    drawCtx.shadowOffsetY = shadowOffsetY;

    if (strokeWidth > 0) {
      drawCtx.strokeText(text, x, y);
    }
    drawCtx.fillText(text, x, y);
  }

  drawCtx.shadowColor = 'transparent';
  drawCtx.shadowBlur = 0;
  drawCtx.shadowOffsetX = 0;
  drawCtx.shadowOffsetY = 0;
}



  function updateSampleText() {
    const sampleTexts = document.querySelectorAll('.sampleText');
    const color = getFontColor();
    const weight = getFontWeight();
    const shadowEnabled = document.getElementById('shadowToggle').checked;

    const shadowColor = document.getElementById('shadowColor')?.value || '#000000';
    const shadowOffsetX = parseInt(document.getElementById('shadowOffsetX')?.value) || 0;
    const shadowOffsetY = parseInt(document.getElementById('shadowOffsetY')?.value) || 0;
    const shadowBlur = parseInt(document.getElementById('shadowBlur')?.value) || 0;

    sampleTexts.forEach(span => {
      span.textContent = input.value;
      span.style.color = color;
      span.style.fontWeight = weight;

      if (shadowEnabled) {
        span.style.textShadow = `${shadowOffsetX}px ${shadowOffsetY}px ${shadowBlur}px ${shadowColor}`;
      } else {
        span.style.textShadow = 'none';
      }
    });
  }

  fonts.forEach(font => {
    const div = document.createElement('div');
    div.style.marginTop = '20px';

    const sampleText = font.isJp ? 'こんにちは' : 'Hello';

    div.innerHTML = `
      <label>
        <input type="checkbox" name="fontSelect" value="${font.name}">
        <span class="fontletter">${font.displayName}:</span>
        <span class="sampleText" style="font-family: '${font.name}';">${sampleText}</span>
      </label>
    `;

    (font.isJp ? jpContainer : nonJpContainer).appendChild(div);
  });

  fontColorInput.addEventListener('input', () => {
    drawText();
    updateSampleText();  // 色が変わったらサンプルの色も変える
  });

  fontWeightInput.addEventListener('input', () => {
    drawText();
    updateSampleText();  // 太さが変わったらサンプルの太さも変える
  });

  input.addEventListener('input', () => {
    drawText();
    updateSampleText();  // 文字内容が変わったらサンプルも更新
  });

  document.querySelectorAll('input[name="fontSelect"]').forEach(cb => {
    cb.addEventListener('change', () => {
      drawText(ctx);
      updateSampleText();  // フォント変更時も反映
    });
  });

  input.addEventListener('input', () => {
    drawText();
    updateSampleText();
  });

  strokeWidthInput.addEventListener('input', () => {
  drawText();
  updateSampleText();
  });

  shadowToggle.addEventListener('change', () => {
    shadowOptions.style.display = shadowToggle.checked ? 'block' : 'none';
    drawText();
    updateSampleText();
  });

  strokeWidthInput.addEventListener('input', () => {
    drawText();
    updateSampleText();
  });

  strokeColorInput.addEventListener('input', () => {
    drawText();
    updateSampleText();
  });


  document.querySelectorAll('input[name="fontSelect"]').forEach(cb => {
    cb.addEventListener('change', () => {
      drawText();         // 引数なしで呼ぶことで ctxParam=ctx(グローバル)を使う
      updateSampleText();
    });
  });


  downloadBtn.addEventListener('click', () => {
    saveHighResPNG();
  });

  // 初期描画
  drawText();
  updateSampleText();

  function saveHighResPNG() {
    const scale = 4;  // 解像度倍率（2〜4あたりで好みで調整）

    // 保存用のキャンバスを作成
    const exportCanvas = document.createElement('canvas');
    exportCanvas.width = canvas.width * scale;
    exportCanvas.height = canvas.height * scale;
    const exportCtx = exportCanvas.getContext('2d');

    // スケーリング
    exportCtx.scale(scale, scale);

    // 背景を透過にするために clearRect（初期状態で十分だが念のため）
    exportCtx.clearRect(0, 0, exportCanvas.width, exportCanvas.height);

    // drawText を保存用のコンテキストで再描画
    drawText(exportCtx, true, true);

    // 保存処理
    const link = document.createElement('a');
    link.download = 'text.png';
    link.href = exportCanvas.toDataURL('image/png');
    link.click();
  }
});

const fontColorPicker = document.getElementById('fontColor');
const fontColorRgb    = document.getElementById('fontColorRgb');

// カラーピッカー変更時 → ペースト枠に反映
fontColorPicker.addEventListener('input', () => {
    fontColorRgb.value = ""; // カラーピッカー優先なのでリセット
});

// RGBペースト時
fontColorRgb.addEventListener('paste', (e) => {
    const text = (e.clipboardData || window.clipboardData).getData('text') || '';
    e.preventDefault();
    const normalized = normalizeRgbText(text);
    if (normalized) {
        fontColorRgb.value = normalized;
        // rgb → #hex に変換してカラーピッカーにも反映
        fontColorPicker.value = rgbToHex(normalized);
    } else {
        fontColorRgb.value = text.trim();
    }
});

// RGBテキスト変更時（手入力でも変換）
fontColorRgb.addEventListener('input', () => {
    const normalized = normalizeRgbText(fontColorRgb.value);
    if (normalized) {
        fontColorPicker.value = rgbToHex(normalized);
    }
});

function normalizeRgbText(text) {
    const nums = text.match(/\d{1,3}/g);
    if (!nums || nums.length < 3) return null;
    const [r, g, b] = nums.map(n => Math.min(255, Math.max(0, parseInt(n))));
    return `${r},${g},${b}`;
}

function rgbToHex(rgbText) {
    const [r, g, b] = rgbText.split(',').map(n => parseInt(n));
    return "#" + [r, g, b].map(x => x.toString(16).padStart(2, '0')).join('');
}

setupColorSync('fontColor', 'fontColorRgb');
setupColorSync('strokeColor', 'strokeColorRgb');

function setupColorSync(pickerId, rgbId) {
    const picker = document.getElementById(pickerId);
    const rgbInput = document.getElementById(rgbId);

    // カラーピッカー → RGB枠更新
    picker.addEventListener('input', () => {
        const hex = picker.value;
        rgbInput.value = hexToRgbString(hex);
    });

    // RGBペースト
    rgbInput.addEventListener('paste', (e) => {
        const text = (e.clipboardData || window.clipboardData).getData('text') || '';
        e.preventDefault();
        const normalized = normalizeRgbText(text);
        if (normalized) {
            rgbInput.value = normalized;
            picker.value = rgbToHex(normalized);
        } else {
            rgbInput.value = text.trim();
        }
    });

    // RGB直接入力
    rgbInput.addEventListener('input', () => {
        const normalized = normalizeRgbText(rgbInput.value);
        if (normalized) {
            picker.value = rgbToHex(normalized);
        }
    });

    // 初期値同期
    rgbInput.value = hexToRgbString(picker.value);
}

function normalizeRgbText(text) {
    const nums = text.match(/\d{1,3}/g);
    if (!nums || nums.length < 3) return null;
    const [r, g, b] = nums.map(n => Math.min(255, Math.max(0, parseInt(n))));
    return `${r},${g},${b}`;
}

function rgbToHex(rgbText) {
    const [r, g, b] = rgbText.split(',').map(n => parseInt(n));
    return "#" + [r, g, b].map(x => x.toString(16).padStart(2, '0')).join('');
}

function hexToRgbString(hex) {
    hex = hex.replace(/^#/, '');
    if (hex.length === 3) {
        hex = hex.split('').map(h => h + h).join('');
    }
    const bigint = parseInt(hex, 16);
    const r = (bigint >> 16) & 255;
    const g = (bigint >> 8) & 255;
    const b = bigint & 255;
    return `${r},${g},${b}`;
}


document.getElementById("editer").addEventListener("click", () => {
  window.open("https://scratch.mit.edu/users/yosiotouzyou2/", "_blank"); // 新しいタブで開く
});

document.getElementById("template").addEventListener("click", () => {
  window.open("https://scratch.mit.edu/users/yosiotouzyou2/", "_blank");
});

document.getElementById("color").addEventListener("click", () => {
  window.open("https://yosiotouzyou2.github.io/color-pallet/", "_blank");
});