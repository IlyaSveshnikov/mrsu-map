import AddressBar from "@/components/addressBar";
import FloorsSwitcher from "@/components/floorsSwitcher";
import SearchBar from "@/components/searchBar";
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { StyleSheet, View } from "react-native";
import { WebView } from 'react-native-webview';
import { floorSvgs } from '../data/floors';

const BUILDING_FLOORS = 9;
const HIGHLIGHT_COLOR = '#EF4444';
// Длина стрелки-указателя в координатах плана. Одинакова для всех аудиторий; увеличьте, чтобы сделать стрелку крупнее.
const ARROW_LENGTH = 360;

function buildHtml(svg: string, highlightRoom?: string): string {
  const highlightScript = highlightRoom
    ? `<script>
    (function () {
      var ROOM = ${JSON.stringify(highlightRoom)};
      var COLOR = '${HIGHLIGHT_COLOR}';

      function recolor(el) {
        var rects = el.querySelectorAll('rect');
        if (rects.length === 0 && el.tagName.toLowerCase() !== 'g') {
          // Аудитория без рамки — подсвечиваем сам элемент.
          el.setAttribute('fill', COLOR);
          el.setAttribute('fill-opacity', '1');
        }
        for (var i = 0; i < rects.length; i++) {
          rects[i].setAttribute('fill', COLOR);
          rects[i].setAttribute('fill-opacity', '1');
        }
      }

      // Рисует покачивающуюся стрелку, указывающую на аудиторию (в координатах плана).
      function drawArrow(svg, b) {
        var NS = 'http://www.w3.org/2000/svg';
        var vb = (svg.getAttribute('viewBox') || '').split(/[\\s,]+/).map(Number);
        var fullY = vb.length === 4 ? vb[1] : 0;

        var cx = b.x + b.width / 2;
        var len = ${ARROW_LENGTH};   // одинаковая длина стрелки для всех аудиторий
        var gap = len * 0.12;        // отступ от аудитории
        var headLen = len * 0.45;    // длина наконечника
        var headHalf = len * 0.33;   // половина ширины наконечника
        var shaftHalf = len * 0.11;  // половина ширины древка
        var bounce = len * 0.16;     // амплитуда покачивания

        // Если над аудиторией есть место — стрелка сверху и указывает вниз, иначе снизу и вверх.
        var pointDown = (b.y - fullY) > (len + gap);
        var d, shift;
        if (pointDown) {
          var tipY = b.y - gap, baseY = tipY - headLen, topY = tipY - len;
          d = 'M' + cx + ',' + tipY +
              ' L' + (cx + headHalf) + ',' + baseY + ' L' + (cx + shaftHalf) + ',' + baseY +
              ' L' + (cx + shaftHalf) + ',' + topY + ' L' + (cx - shaftHalf) + ',' + topY +
              ' L' + (cx - shaftHalf) + ',' + baseY + ' L' + (cx - headHalf) + ',' + baseY + ' Z';
          shift = bounce;
        } else {
          var tY = b.y + b.height + gap, bY = tY + headLen, botY = tY + len;
          d = 'M' + cx + ',' + tY +
              ' L' + (cx + headHalf) + ',' + bY + ' L' + (cx + shaftHalf) + ',' + bY +
              ' L' + (cx + shaftHalf) + ',' + botY + ' L' + (cx - shaftHalf) + ',' + botY +
              ' L' + (cx - shaftHalf) + ',' + bY + ' L' + (cx - headHalf) + ',' + bY + ' Z';
          shift = -bounce;
        }

        var g = document.createElementNS(NS, 'g');
        var path = document.createElementNS(NS, 'path');
        path.setAttribute('d', d);
        path.setAttribute('fill', COLOR);
        path.setAttribute('stroke', '#ffffff');
        path.setAttribute('stroke-width', String(len * 0.05));
        path.setAttribute('stroke-linejoin', 'round');
        g.appendChild(path);

        // Покачивание стрелки в сторону аудитории.
        var anim = document.createElementNS(NS, 'animateTransform');
        anim.setAttribute('attributeName', 'transform');
        anim.setAttribute('type', 'translate');
        anim.setAttribute('values', '0 0; 0 ' + shift + '; 0 0');
        anim.setAttribute('dur', '0.9s');
        anim.setAttribute('repeatCount', 'indefinite');
        g.appendChild(anim);

        svg.appendChild(g); // поверх плана
      }

      // getBBox может вернуть нулевой размер, пока WebKit не завершил вёрстку SVG.
      // Поэтому повторяем измерение несколько кадров, пока геометрия не появится.
      function placeArrow(svg, el, attempt) {
        var b = null;
        try { b = el.getBBox(); } catch (e) {}
        if (b && b.width && b.height) { drawArrow(svg, b); return; }
        if (attempt < 60) requestAnimationFrame(function () { placeArrow(svg, el, attempt + 1); });
      }

      function run() {
        var el = document.getElementById(ROOM);
        if (!el) return;
        el.classList.add('mrsu-highlight');
        recolor(el);
        var svg = el.ownerSVGElement || document.querySelector('svg');
        if (svg) placeArrow(svg, el, 0);
      }

      if (document.readyState === 'complete') run();
      else window.addEventListener('load', run);
    })();
  </script>`
    : '';

  return `<!DOCTYPE html>
<html>
<head>
  <meta name="viewport" content="width=device-width, initial-scale=1.0, minimum-scale=0.5, maximum-scale=10.0, user-scalable=yes">
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    html, body {
      width: 100%;
      height: 100%;
      background: #f3f4f6;
    }
    body {
      display: flex;
      justify-content: center;
      align-items: center;
      overflow: auto;
      /* по бокам отступ больше, чем сверху/снизу, чтобы план не упирался в боковые грани */
      padding: 28px 28px;
    }
    /* План целиком вписывается в экран в любой ориентации (и по ширине, и по высоте),
       приближение деталей — щипком. */
    svg {
      max-width: 100%;
      max-height: 100%;
      width: auto;
      height: auto;
      touch-action: pan-x pan-y pinch-zoom;
    }
    .mrsu-highlight {
      transform-box: fill-box;
      transform-origin: center;
      animation: mrsuPulse 0.9s ease-in-out 0s 4 alternate;
    }
    @keyframes mrsuPulse {
      from { transform: scale(1); }
      to { transform: scale(1.12); }
    }
  </style>
</head>
<body>${svg}${highlightScript}</body>
</html>`;
}


export default function MapScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ room?: string; floor?: string; q?: string }>();
  const [currentFloor, setCurrentFloor] = useState(1);
  const [highlight, setHighlight] = useState<{ room: string; floor: number; key: string } | null>(null);

  // Реакция на поиск аудитории: переключаемся на нужный этаж и подсвечиваем её.
  useEffect(() => {
    const room = params.room;
    const floor = params.floor ? Number(params.floor) : NaN;
    if (room && !Number.isNaN(floor)) {
      setCurrentFloor(floor);
      setHighlight({ room, floor, key: params.q ?? room });
    }
  }, [params.room, params.floor, params.q]);

  // Ручное переключение этажей сбрасывает подсветку/зум, чтобы он не повторялся
  // при возврате на этаж аудитории — зум срабатывает только один раз после поиска.
  const handleFloorChange = (floor: number) => {
    setHighlight(null);
    setCurrentFloor(floor);
  };

  const svg = floorSvgs[currentFloor];
  const highlightRoom = highlight && highlight.floor === currentFloor ? highlight.room : undefined;

  return (
    <View style={styles.container}>
      <WebView
        key={`${currentFloor}:${highlight?.key ?? 'none'}`}
        source={{ html: svg ? buildHtml(svg, highlightRoom) : buildHtml(`
          <div style="display:flex;flex-direction:column;align-items:center;gap:12px;">
            <span style="font-size:96px;font-weight:700;color:#d1d5db;">${currentFloor}</span>
            <span style="font-size:18px;color:#9ca3af;font-family:system-ui;">План этажа в разработке</span>
          </div>
        `) }}
        style={StyleSheet.absoluteFill}
        scrollEnabled={true}
        showsHorizontalScrollIndicator={false}
        showsVerticalScrollIndicator={false}
      />

      <AddressBar
        title="Корпус №1"
        subtitle="ул. Большевистская, д. 68/1"
        onPress={() => router.push('/corps')}
      />
      <View style={styles.bottomBarWrap} pointerEvents="box-none">
        <View style={styles.bottomBar}>
          <SearchBar
            onLegends={() => router.push('/legends')}
            onNavigation={() => router.push('/navigation_page')}
          />
          <View style={styles.divider} />
          <FloorsSwitcher
            currentFloor={currentFloor}
            minFloor={1}
            maxFloor={BUILDING_FLOORS}
            onFloorChange={handleFloorChange}
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3f4f6',
  },
  bottomBarWrap: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 40,
    alignItems: 'center',
  },
  bottomBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    padding: 8,
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 10,
    elevation: 6,
  },
  divider: {
    width: 1,
    height: 24,
    backgroundColor: '#bdbfc3',
    marginHorizontal: 6,
  },
});
