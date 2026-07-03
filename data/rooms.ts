import { floorSvgs } from './floors';

/**
 * Индекс аудиторий: номер аудитории -> номер этажа.
 *
 * Строится автоматически из SVG-планов: каждая аудитория на плане — это
 * группа вида <g id="201">, где id — номер аудитории. Чтобы аудитория стала
 * доступна для поиска, достаточно задать ей такой id в assets/floors/floorN.svg
 * и синхронизировать планы (npm-скрипт sync-floors).
 */

// Совпадает с id-группами аудиторий: 2–4 цифры и необязательный суффикс —
// буквы (228a) или дробь с цифрами (412/4).
// У группы могут быть и другие атрибуты (<g id="239" opacity="0.75">), поэтому
// после id не требуется закрывающий ">".
const ROOM_ID_RE = /<g id="(\d{2,4}(?:[a-zA-Z]+|\/\d+)?)"/g;

function buildIndex(): Record<string, number> {
  const index: Record<string, number> = {};
  for (const [floorStr, svg] of Object.entries(floorSvgs)) {
    const floor = Number(floorStr);
    let match: RegExpExecArray | null;
    ROOM_ID_RE.lastIndex = 0;
    while ((match = ROOM_ID_RE.exec(svg)) !== null) {
      index[normalizeRoom(match[1])] = floor;
    }
  }
  return index;
}

function normalizeRoom(room: string): string {
  return room.trim().toLowerCase();
}

export const roomToFloor: Record<string, number> = buildIndex();

/** Возвращает номер этажа, на котором находится аудитория, или null, если её нет. */
export function findRoomFloor(room: string): number | null {
  const floor = roomToFloor[normalizeRoom(room)];
  return floor ?? null;
}
