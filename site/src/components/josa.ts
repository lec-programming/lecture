/** 수 뒤에 붙는 조사. 소리 내어 읽을 때 받침이 있으면 앞의 것, 없으면 뒤의 것: josa(8, '은', '는')은 '은' */
export const josa = (value: number, withFinal: string, without: string) => ([0, 1, 3, 6, 7, 8].includes(Math.abs(value) % 10) ? withFinal : without);

/** 수 뒤의 '로'와 '으로'. ㄹ 받침(1, 7, 8)에는 '로'가 붙는다. */
export const josaRo = (value: number) => ([0, 3, 6].includes(Math.abs(value) % 10) ? '으로' : '로');
