// 컴파일러 메시지 사전. 메시지는 실습 환경에서 틀린 코드를 컴파일하거나 실행해 받은 것이다.
// 항목을 더할 때도 틀린 코드와 고친 코드를 모두 돌려 본다. 고친 코드는 경고가 없어야 한다.
//
// find는 따옴표(‘ ’ `)를 모두 '로 바꾼 한 줄에서 찾는 정규식이다. 대소문자는 가리지 않는다.
export interface CompilerMessage {
  id: string;
  group: string;
  find: RegExp;
  message: string;
  /* 무슨 뜻인가 */
  mean: string;
  /* 까닭과 고치는 법 */
  why: string;
  bad: string;
  good: string;
  /* 교안의 자리. /course/ 뒤에 붙는다 */
  link: string;
}

export const compilerMessages: CompilerMessage[] = [
  {
    id: 'semi-decl',
    group: '글자와 기호',
    find: /expected ',' or ';' before/i,
    message: `error: expected ‘,’ or ‘;’ before ‘printf’`,
    mean: '앞줄 끝에 세미콜론이 없습니다',
    why: 'printf 앞에 와야 할 것이 없다는 말입니다. 메시지가 가리킨 줄이 아니라 바로 앞줄의 끝을 봅니다.',
    bad: `int age = 20
printf("%d\\n", age);`,
    good: `int age = 20;
printf("%d\\n", age);`,
    link: 'topic-01-intro/#errors',
  },
  {
    id: 'semi-return',
    group: '글자와 기호',
    find: /expected ';' (before|after)/i,
    message: `error: expected ‘;’ before ‘return’`,
    mean: '앞줄 끝에 세미콜론이 없습니다',
    why: 'return 앞에서 문장이 끝나지 않았습니다. 앞줄 끝에 세미콜론을 붙입니다.',
    bad: `printf("Hi\\n")
return 0;`,
    good: `printf("Hi\\n");
return 0;`,
    link: 'topic-01-intro/#errors',
  },
  {
    id: 'end-of-input',
    group: '글자와 기호',
    find: /at end of input/i,
    message: `error: expected declaration or statement at end of input`,
    mean: '닫는 중괄호가 모자랍니다',
    why: '파일 끝까지 읽었는데 아직 끝나지 않은 중괄호가 있습니다. 여는 것과 닫는 것의 수를 셉니다.',
    bad: `int main(void) {
    if (1) {
        printf("Hi\\n");
    return 0;
}`,
    good: `int main(void) {
    if (1) {
        printf("Hi\\n");
    }
    return 0;
}`,
    link: 'topic-01-intro/#style',
  },
  {
    id: 'extra-brace',
    group: '글자와 기호',
    find: /expected identifier or '\(' before '}'/i,
    message: `error: expected identifier or ‘(’ before ‘}’ token`,
    mean: '닫는 중괄호가 하나 많습니다',
    why: '함수가 이미 끝났는데 또 닫았습니다. 들여쓰기를 맞춰 보면 남는 것이 보입니다.',
    bad: `int main(void) {
    printf("Hi\\n");
    return 0;
}
}`,
    good: `int main(void) {
    printf("Hi\\n");
    return 0;
}`,
    link: 'topic-01-intro/#style',
  },
  {
    id: 'paren',
    group: '글자와 기호',
    find: /expected '\)' before/i,
    message: `error: expected ‘)’ before ‘;’ token`,
    mean: '닫는 괄호가 없습니다',
    why: 'printf를 연 괄호가 닫히기 전에 세미콜론이 나왔습니다.',
    bad: `printf("Hi\\n";`,
    good: `printf("Hi\\n");`,
    link: 'topic-01-intro/#errors',
  },
  {
    id: 'quote',
    group: '글자와 기호',
    find: /missing terminating/i,
    message: `warning: missing terminating " character`,
    mean: '닫는 큰따옴표가 없습니다',
    why: '큰따옴표로 연 글은 같은 줄에서 닫아야 합니다. 이 하나 때문에 다른 오류가 줄줄이 따라 나옵니다.',
    bad: `printf("Hi\\n);`,
    good: `printf("Hi\\n");`,
    link: 'topic-01-intro/#errors',
  },
  {
    id: 'stray',
    group: '글자와 기호',
    find: /stray '/i,
    message: `error: stray ‘\\342’ in program`,
    mean: 'C가 모르는 글자가 섞였습니다',
    why: '문서나 메신저에서 복사하면 따옴표가 둥근 모양으로 바뀝니다. 키보드로 다시 칩니다.',
    bad: `printf(“Hi”);`,
    good: `printf("Hi");`,
    link: 'topic-01-intro/#errors',
  },
  {
    id: 'include',
    group: '글자와 기호',
    find: /\.h: No such file/i,
    message: `fatal error: stdoi.h: No such file or directory`,
    mean: '그런 헤더 파일이 없습니다',
    why: '헤더 이름을 잘못 쳤습니다. stdio는 standard input output을 줄인 말입니다.',
    bad: `#include <stdoi.h>

int main(void) {
    return 0;
}`,
    good: `#include <stdio.h>

int main(void) {
    return 0;
}`,
    link: 'topic-01-intro/#hello',
  },
  {
    id: 'expr-before',
    group: '글자와 기호',
    find: /expected expression before '(int|char|double|float|long|struct)'/i,
    message: `error: expected expression before ‘int’`,
    mean: '값이 와야 할 자리에 타입이 왔습니다',
    why: '함수를 부를 때는 타입을 쓰지 않습니다. 타입은 함수를 만들 때만 씁니다.',
    bad: `printf("%d\\n", square(int 3));`,
    good: `printf("%d\\n", square(3));`,
    link: 'topic-05-functions/#mistakes',
  },
  {
    id: 'if-paren',
    group: '글자와 기호',
    find: /expected '\(' before/i,
    message: `error: expected ‘(’ before ‘age’`,
    mean: '여는 괄호가 없습니다',
    why: 'if, while, for의 조건은 괄호로 감싸야 합니다. 파이썬처럼 괄호 없이 쓰면 안 됩니다.',
    bad: `int age = 20;
if age > 19 {
    printf("adult\\n");
}`,
    good: `int age = 20;
if (age > 19) {
    printf("adult\\n");
}`,
    link: 'topic-03-control-flow/#if',
  },
  {
    id: 'def-semi',
    group: '글자와 기호',
    find: /expected identifier or '\(' before '{'/i,
    message: `error: expected identifier or ‘(’ before ‘{’ token`,
    mean: '함수를 만드는 줄에 세미콜론이 있습니다',
    why: '세미콜론에서 선언이 끝나 버려 중괄호가 주인을 잃었습니다. 함수를 만들 때는 세미콜론을 붙이지 않습니다.',
    bad: `int square(int n); {
    return n * n;
}`,
    good: `int square(int n) {
    return n * n;
}`,
    link: 'topic-05-functions/#mistakes',
  },
  {
    id: 'struct-semi',
    group: '글자와 기호',
    find: /expected ';', identifier or '\('/i,
    message: `error: expected ‘;’, identifier or ‘(’ before ‘int’`,
    mean: '구조체 끝에 세미콜론이 없습니다',
    why: 'struct를 만든 닫는 중괄호 뒤에는 세미콜론이 붙습니다. 메시지는 그 아랫줄을 가리킵니다.',
    bad: `struct Point {
    int x;
    int y;
}`,
    good: `struct Point {
    int x;
    int y;
};`,
    link: 'topic-08-structs/#define-errors',
  },
  {
    id: 'expr-missing',
    group: '글자와 기호',
    find: /expected expression before (?!'(int|char|double|float|long|struct)')/i,
    message: `error: expected expression before ‘;’ token`,
    mean: '값이 와야 할 자리가 비었습니다',
    why: '=의 오른쪽이나 쉼표 뒤를 비워 두었습니다. 바로 윗줄이 덜 끝났을 때도 나옵니다.',
    bad: `int age = ;
printf("%d\\n", age);`,
    good: `int age = 20;
printf("%d\\n", age);`,
    link: 'topic-01-intro/#errors',
  },
  {
    id: 'undeclared',
    group: '이름과 선언',
    find: /undeclared \(first use/i,
    message: `error: ‘Age’ undeclared (first use in this function); did you mean ‘age’?`,
    mean: '그런 이름의 변수가 없습니다',
    why: '만들지 않았거나 이름을 다르게 쳤습니다. 대문자와 소문자도 다른 글자입니다.',
    bad: `int age = 20;
printf("%d\\n", Age);`,
    good: `int age = 20;
printf("%d\\n", age);`,
    link: 'topic-01-intro/#declare',
  },
  {
    id: 'implicit',
    group: '이름과 선언',
    find: /implicit declaration of function/i,
    message: `error: implicit declaration of function ‘print’; did you mean ‘printf’? [-Wimplicit-function-declaration]`,
    mean: '그런 이름의 함수를 모릅니다',
    why: '함수 이름을 잘못 쳤거나, 부르는 줄보다 아래에 만들어 두고 선언하지 않았습니다.',
    bad: `print("Hi\\n");`,
    good: `printf("Hi\\n");`,
    link: 'topic-05-functions/#declaration',
  },
  {
    id: 'implicit-lib',
    group: '이름과 선언',
    find: /include '<|incompatible implicit declaration/i,
    message: `error: implicit declaration of function ‘strlen’ [-Wimplicit-function-declaration]
note: include ‘<string.h>’ or provide a declaration of ‘strlen’`,
    mean: '#include를 빠뜨렸습니다',
    why: 'C가 갖고 있는 함수지만 어느 헤더에 있는지 알려 주어야 합니다. 메시지에 나온 include 줄을 파일 맨 위에 적습니다.',
    bad: `#include <stdio.h>

int main(void) {
    printf("%zu\\n", strlen("cat"));
    return 0;
}`,
    good: `#include <stdio.h>
#include <string.h>

int main(void) {
    printf("%zu\\n", strlen("cat"));
    return 0;
}`,
    link: 'topic-07-arrays-strings/#length',
  },
  {
    id: 'unknown-type',
    group: '이름과 선언',
    find: /unknown type name(?!.*use 'struct')/i,
    message: `error: unknown type name ‘Int’; did you mean ‘int’?`,
    mean: '그런 이름의 타입이 없습니다',
    why: '타입 이름을 잘못 쳤습니다. C의 타입은 모두 소문자입니다.',
    bad: `Int age = 20;
printf("%d\\n", age);`,
    good: `int age = 20;
printf("%d\\n", age);`,
    link: 'topic-01-intro/#types',
  },
  {
    id: 'redeclare',
    group: '이름과 선언',
    find: /redefinition of|redeclaration of/i,
    message: `error: redefinition of ‘age’`,
    mean: '같은 이름의 변수를 두 번 만들었습니다',
    why: '타입은 처음 만들 때 한 번만 씁니다. 두 번째부터는 이름만 적어 값을 바꿉니다.',
    bad: `int age = 20;
int age = 21;
printf("%d\\n", age);`,
    good: `int age = 20;
age = 21;
printf("%d\\n", age);`,
    link: 'topic-01-intro/#assign',
  },
  {
    id: 'uninit',
    group: '이름과 선언',
    find: /used uninitialized/i,
    message: `warning: ‘total’ is used uninitialized [-Wuninitialized]`,
    mean: '아무것도 넣지 않은 변수를 읽었습니다',
    why: '변수를 만들기만 하면 그 안에 무엇이 들어 있는지 모릅니다. 만들 때 첫 값을 넣습니다.',
    bad: `int total;
total = total + 5;
printf("%d\\n", total);`,
    good: `int total = 0;
total = total + 5;
printf("%d\\n", total);`,
    link: 'topic-01-intro/#declare',
  },
  {
    id: 'unused',
    group: '이름과 선언',
    find: /unused (variable|parameter)|set but not used/i,
    message: `warning: unused variable ‘year’ [-Wunused-variable]`,
    mean: '만들어 놓고 쓰지 않은 변수입니다',
    why: '실행은 됩니다. 필요 없으면 지우고, 쓰려던 것이면 이름을 잘못 친 곳이 없는지 봅니다.',
    bad: `int age = 20;
int year = 2027;
printf("%d\\n", age);`,
    good: `int age = 20;
printf("%d\\n", age);`,
    link: 'topic-01-intro/#mistakes',
  },
  {
    id: 'fmt-double',
    group: '출력과 입력',
    find: /expects argument of type 'int', but.*'(double|float)'/i,
    message: `warning: format ‘%d’ expects argument of type ‘int’, but argument 2 has type ‘double’ [-Wformat=]`,
    mean: '%d 자리에 실수를 넣었습니다',
    why: '실수는 %f로 출력합니다. 그대로 실행하면 엉뚱한 수가 나옵니다.',
    bad: `double pi = 3.14;
printf("%d\\n", pi);`,
    good: `double pi = 3.14;
printf("%f\\n", pi);`,
    link: 'topic-02-io-expressions/#mismatch',
  },
  {
    id: 'fmt-int',
    group: '출력과 입력',
    find: /expects argument of type 'double', but/i,
    message: `warning: format ‘%f’ expects argument of type ‘double’, but argument 2 has type ‘int’ [-Wformat=]`,
    mean: '%f 자리에 정수를 넣었습니다',
    why: '정수는 %d로 출력합니다. 평균처럼 소수가 필요하면 먼저 double로 계산합니다.',
    bad: `int sum = 7;
printf("%f\\n", sum / 2);`,
    good: `int sum = 7;
printf("%f\\n", sum / 2.0);`,
    link: 'topic-02-io-expressions/#mismatch',
  },
  {
    id: 'fmt-missing',
    group: '출력과 입력',
    find: /expects a matching/i,
    message: `warning: format ‘%d’ expects a matching ‘int’ argument [-Wformat=]`,
    mean: '%d는 있는데 넣을 값이 없습니다',
    why: '따옴표 안의 %d 수와 뒤에 적은 값의 수를 맞춥니다.',
    bad: `int a = 3;
printf("%d %d\\n", a);`,
    good: `int a = 3;
printf("%d %d\\n", a, a);`,
    link: 'topic-02-io-expressions/#mismatch',
  },
  {
    id: 'fmt-extra',
    group: '출력과 입력',
    find: /too many arguments for format/i,
    message: `warning: too many arguments for format [-Wformat-extra-args]`,
    mean: '값이 남았습니다',
    why: '뒤에 적은 값이 %d보다 많습니다. %d를 빠뜨리지 않았는지 봅니다.',
    bad: `int a = 3;
printf("a\\n", a);`,
    good: `int a = 3;
printf("a = %d\\n", a);`,
    link: 'topic-02-io-expressions/#mismatch',
  },
  {
    id: 'scanf-amp',
    group: '출력과 입력',
    find: /expects argument of type '(int|double|float|char) \*', but argument \d+ has type '(int|double|float|char)'/i,
    message: `warning: format ‘%d’ expects argument of type ‘int *’, but argument 2 has type ‘int’ [-Wformat=]`,
    mean: 'scanf에 &를 빠뜨렸습니다',
    why: 'scanf는 값이 아니라 어디에 넣을지를 받습니다. 그대로 실행하면 대개 바로 죽습니다.',
    bad: `int age = 0;
scanf("%d", age);
printf("%d\\n", age);`,
    good: `int age = 0;
scanf("%d", &age);
printf("%d\\n", age);`,
    link: 'topic-02-io-expressions/#ampersand',
  },
  {
    id: 'scanf-double',
    group: '출력과 입력',
    find: /expects argument of type 'float \*', but.*'double \*'/i,
    message: `warning: format ‘%f’ expects argument of type ‘float *’, but argument 2 has type ‘double *’ [-Wformat=]`,
    mean: 'scanf에서 double은 %lf입니다',
    why: 'printf는 %f면 되지만 scanf에서는 %lf라고 써야 합니다.',
    bad: `double height = 0;
scanf("%f", &height);
printf("%f\\n", height);`,
    good: `double height = 0;
scanf("%lf", &height);
printf("%f\\n", height);`,
    link: 'topic-02-io-expressions/#scanf-types',
  },
  {
    id: 'assign-cond',
    group: '계산과 조건',
    find: /suggest parentheses around assignment/i,
    message: `warning: suggest parentheses around assignment used as truth value [-Wparentheses]`,
    mean: '==를 쓰려다 =를 썼습니다',
    why: '괄호를 권하는 말이지만 진짜 까닭은 =입니다. 19를 넣고, 언제나 참이 됩니다.',
    bad: `int age = 20;
if (age = 19) {
    printf("19\\n");
}`,
    good: `int age = 20;
if (age == 19) {
    printf("19\\n");
}`,
    link: 'topic-03-control-flow/#assign-trap',
  },
  {
    id: 'chain',
    group: '계산과 조건',
    find: /X<=Y<=Z/i,
    message: `warning: comparisons like ‘X<=Y<=Z’ do not have their mathematical meaning [-Wparentheses]`,
    mean: '부등호를 수학처럼 이어 썼습니다',
    why: '13 <= age의 결과인 0이나 1을 다시 18과 견줍니다. &&로 나눠 씁니다.',
    bad: `int age = 20;
if (13 <= age <= 18) {
    printf("teen\\n");
}`,
    good: `int age = 20;
if (13 <= age && age <= 18) {
    printf("teen\\n");
}`,
    link: 'topic-03-control-flow/#range',
  },
  {
    id: 'empty-if',
    group: '계산과 조건',
    find: /suggest braces around empty body/i,
    message: `warning: suggest braces around empty body in an ‘if’ statement [-Wempty-body]`,
    mean: 'if 바로 뒤에 세미콜론이 있습니다',
    why: '세미콜론에서 if가 끝나 버려 아래 중괄호는 언제나 실행됩니다.',
    bad: `int age = 20;
if (age < 19);
{
    printf("minor\\n");
}`,
    good: `int age = 20;
if (age < 19) {
    printf("minor\\n");
}`,
    link: 'topic-03-control-flow/#mistakes',
  },
  {
    id: 'else',
    group: '계산과 조건',
    find: /'else' without a previous/i,
    message: `error: ‘else’ without a previous ‘if’`,
    mean: '짝이 되는 if가 없는 else입니다',
    why: 'if 뒤의 세미콜론이나 잘못 닫은 중괄호 때문에 if가 먼저 끝났습니다.',
    bad: `int age = 20;
if (age < 19); {
    printf("minor\\n");
} else {
    printf("adult\\n");
}`,
    good: `int age = 20;
if (age < 19) {
    printf("minor\\n");
} else {
    printf("adult\\n");
}`,
    link: 'topic-03-control-flow/#else',
  },
  {
    id: 'indent',
    group: '계산과 조건',
    find: /clause does not guard/i,
    message: `warning: this ‘if’ clause does not guard... [-Wmisleading-indentation]`,
    mean: '들여썼지만 if에 속하지 않습니다',
    why: '중괄호가 없으면 if는 바로 다음 한 문장만 맡습니다. 언제나 중괄호를 씁니다.',
    bad: `int age = 20;
if (age < 19)
    printf("minor\\n");
    printf("no beer\\n");`,
    good: `int age = 20;
if (age < 19) {
    printf("minor\\n");
    printf("no beer\\n");
}`,
    link: 'topic-03-control-flow/#mistakes',
  },
  {
    id: 'fallthrough',
    group: '계산과 조건',
    find: /may fall through/i,
    message: `warning: this statement may fall through [-Wimplicit-fallthrough=]`,
    mean: 'case 끝에 break가 없습니다',
    why: 'break가 없으면 다음 case까지 이어서 실행합니다.',
    bad: `int n = 1;
switch (n) {
    case 1:
        printf("one\\n");
    case 2:
        printf("two\\n");
        break;
}`,
    good: `int n = 1;
switch (n) {
    case 1:
        printf("one\\n");
        break;
    case 2:
        printf("two\\n");
        break;
}`,
    link: 'topic-03-control-flow/#switch',
  },
  {
    id: 'lvalue',
    group: '계산과 조건',
    find: /lvalue required/i,
    message: `error: lvalue required as left operand of assignment`,
    mean: '=의 왼쪽에 넣을 곳이 없습니다',
    why: '=의 왼쪽에는 값을 담을 변수 하나만 옵니다. 계산은 오른쪽에 씁니다.',
    bad: `int a = 3;
int b = 0;
a + 1 = b;
printf("%d\\n", b);`,
    good: `int a = 3;
int b = 0;
b = a + 1;
printf("%d\\n", b);`,
    link: 'topic-01-intro/#assign',
  },
  {
    id: 'div-zero',
    group: '계산과 조건',
    find: /division by zero/i,
    message: `warning: division by zero [-Wdiv-by-zero]`,
    mean: '0으로 나누고 있습니다',
    why: '실행하면 프로그램이 그 자리에서 죽습니다. 나누기 전에 0인지 묻습니다.',
    bad: `int n = 7 / 0;
printf("%d\\n", n);`,
    good: `int n = 7 / 2;
printf("%d\\n", n);`,
    link: 'topic-02-io-expressions/#mistakes',
  },
  {
    id: 'no-effect',
    group: '계산과 조건',
    find: /statement with no effect|value computed is not used/i,
    message: `warning: statement with no effect [-Wunused-value]`,
    mean: '계산만 하고 아무 데도 넣지 않았습니다',
    why: 'n + 1은 계산하고 버립니다. n을 바꾸려면 다시 넣습니다.',
    bad: `int n = 3;
n + 1;
printf("%d\\n", n);`,
    good: `int n = 3;
n = n + 1;
printf("%d\\n", n);`,
    link: 'topic-02-io-expressions/#compound',
  },
  {
    id: 'break-out',
    group: '계산과 조건',
    find: /(break|continue) statement not within/i,
    message: `error: break statement not within loop or switch`,
    mean: 'break가 루프 밖에 있습니다',
    why: 'break는 루프나 switch 안에서만 씁니다. 중괄호가 일찍 닫히지 않았는지 봅니다.',
    bad: `int n = 3;
if (n > 2) {
    break;
}`,
    good: `int n = 3;
while (n > 0) {
    if (n == 2) {
        break;
    }
    n--;
}`,
    link: 'topic-03-control-flow/#break-continue',
  },
  {
    id: 'binary',
    group: '계산과 조건',
    find: /invalid operands to binary/i,
    message: `error: invalid operands to binary % (have ‘double’ and ‘int’)`,
    mean: '그 연산자를 쓸 수 없는 값입니다',
    why: '%는 정수에만 씁니다. 구조체 둘을 ==로 견줄 때도 이 메시지가 나옵니다.',
    bad: `double height = 172.5;
printf("%d\\n", height % 10);`,
    good: `int height = 172;
printf("%d\\n", height % 10);`,
    link: 'topic-02-io-expressions/#remainder',
  },
  {
    id: 'called',
    group: '계산과 조건',
    find: /called object/i,
    message: `error: called object is not a function or function pointer`,
    mean: '함수가 아닌데 괄호를 붙였습니다',
    why: '수학에서는 2(a + b)라고 쓰지만 C에서는 곱하기를 빠뜨릴 수 없습니다.',
    bad: `int a = 3;
int b = 4;
printf("%d\\n", 2(a + b));`,
    good: `int a = 3;
int b = 4;
printf("%d\\n", 2 * (a + b));`,
    link: 'topic-02-io-expressions/#arithmetic',
  },
  {
    id: 'few',
    group: '함수',
    find: /too few arguments to function/i,
    message: `error: too few arguments to function ‘add’`,
    mean: '함수에 값을 덜 넘겼습니다',
    why: '함수가 받기로 한 값의 수만큼 넘겨야 합니다. note로 나오는 줄이 그 함수입니다.',
    bad: `printf("%d\\n", add(3));`,
    good: `printf("%d\\n", add(3, 4));`,
    link: 'topic-05-functions/#mistakes',
  },
  {
    id: 'many',
    group: '함수',
    find: /too many arguments to function/i,
    message: `error: too many arguments to function ‘square’`,
    mean: '함수에 값을 더 넘겼습니다',
    why: '함수가 받기로 한 값보다 많이 적었습니다.',
    bad: `printf("%d\\n", square(3, 4));`,
    good: `printf("%d\\n", square(3));`,
    link: 'topic-05-functions/#mistakes',
  },
  {
    id: 'no-return',
    group: '함수',
    find: /control reaches end/i,
    message: `warning: control reaches end of non-void function [-Wreturn-type]`,
    mean: 'return 없이 끝날 수 있습니다',
    why: '값을 돌려주기로 한 함수인데 return을 만나지 않고 끝나는 길이 있습니다.',
    bad: `int bigger(int a, int b) {
    if (a > b) {
        return a;
    }
}`,
    good: `int bigger(int a, int b) {
    if (a > b) {
        return a;
    }
    return b;
}`,
    link: 'topic-05-functions/#return',
  },
  {
    id: 'void-value',
    group: '함수',
    find: /void value not ignored/i,
    message: `error: void value not ignored as it ought to be`,
    mean: '돌려주지 않는 함수의 값을 쓰려고 했습니다',
    why: 'void 함수는 아무것도 돌려주지 않습니다. 값을 받으려면 return하는 함수로 바꿉니다.',
    bad: `int n = hello();
printf("%d\\n", n);`,
    good: `hello();`,
    link: 'topic-05-functions/#print-or-return',
  },
  {
    id: 'conflict',
    group: '함수',
    find: /conflicting types for/i,
    message: `error: conflicting types for ‘half’; have ‘double(int)’`,
    mean: '선언과 정의가 다릅니다',
    why: '위에 적어 둔 선언과 아래에 만든 함수의 타입이 다릅니다. 둘을 똑같이 맞춥니다.',
    bad: `int half(int n);

double half(int n) {
    return n / 2.0;
}`,
    good: `double half(int n);

double half(int n) {
    return n / 2.0;
}`,
    link: 'topic-05-functions/#declaration',
  },
  {
    id: 'undefined-ref',
    group: '함수',
    find: /undefined reference to (?!.?main\b)/i,
    message: `undefined reference to \`add'`,
    mean: '선언만 있고 만든 함수가 없습니다',
    why: '컴파일은 됐는데 이어 붙일 때 함수를 찾지 못했습니다. 이름이 다르거나 아직 만들지 않았습니다.',
    bad: `int add(int a, int b);

printf("%d\\n", add(3, 4));`,
    good: `int add(int a, int b) {
    return a + b;
}

printf("%d\\n", add(3, 4));`,
    link: 'topic-05-functions/#declaration',
  },
  {
    id: 'undefined-main',
    group: '함수',
    find: /undefined reference to .?main\b/i,
    message: `undefined reference to \`main'`,
    mean: 'main 함수가 없습니다',
    why: '프로그램은 main에서 시작합니다. mian처럼 잘못 쳤거나, 파일을 저장하지 않고 실행했습니다.',
    bad: `int mian(void) {
    printf("Hi\\n");
    return 0;
}`,
    good: `int main(void) {
    printf("Hi\\n");
    return 0;
}`,
    link: 'topic-01-intro/#hello',
  },
  {
    id: 'excess',
    group: '배열과 문자열',
    find: /excess elements/i,
    message: `warning: excess elements in array initializer`,
    mean: '칸보다 값이 많습니다',
    why: '배열의 칸 수와 중괄호 안의 값의 수를 맞춥니다. 칸 수를 비워 두면 컴파일러가 셉니다.',
    bad: `int a[2] = {1, 2, 3};
printf("%d\\n", a[0]);`,
    good: `int a[] = {1, 2, 3};
printf("%d\\n", a[0]);`,
    link: 'topic-04-types-arrays/#array-init',
  },
  {
    id: 'vla',
    group: '배열과 문자열',
    find: /variable-sized object/i,
    message: `error: variable-sized object may not be initialized except with an empty initializer`,
    mean: '칸 수가 변수인 배열에는 첫 값을 넣을 수 없습니다',
    why: '칸 수에는 숫자나 #define으로 붙인 이름을 씁니다. 실행 중에 정해야 하면 malloc을 씁니다.',
    bad: `int n = 3;
int a[n] = {1, 2, 3};
printf("%d\\n", a[0]);`,
    good: `int a[3] = {1, 2, 3};
printf("%d\\n", a[0]);`,
    link: 'topic-04-types-arrays/#define',
  },
  {
    id: 'array-assign',
    group: '배열과 문자열',
    find: /assignment to expression with array type/i,
    message: `error: assignment to expression with array type`,
    mean: '배열에는 통째로 넣을 수 없습니다',
    why: '배열은 =로 베낄 수 없습니다. 루프로 한 칸씩 옮기거나, 문자열이면 strcpy를 씁니다.',
    bad: `char word[8] = "cat";
word = "dog";
printf("%s\\n", word);`,
    good: `char word[8] = "cat";
strcpy(word, "dog");
printf("%s\\n", word);`,
    link: 'topic-07-arrays-strings/#copy',
  },
  {
    id: 'subscript',
    group: '배열과 문자열',
    find: /subscripted value is neither/i,
    message: `error: subscripted value is neither array nor pointer nor vector`,
    mean: '배열이 아닌데 대괄호를 붙였습니다',
    why: 'n은 칸이 하나뿐인 변수입니다. 배열 이름을 쓰려던 것인지 봅니다.',
    bad: `int n = 3;
printf("%d\\n", n[0]);`,
    good: `int n[3] = {3, 0, 0};
printf("%d\\n", n[0]);`,
    link: 'topic-04-types-arrays/#array',
  },
  {
    id: 'sizeof-param',
    group: '배열과 문자열',
    find: /on array function parameter/i,
    message: `warning: ‘sizeof’ on array function parameter ‘a’ will return size of ‘int *’ [-Wsizeof-array-argument]`,
    mean: '함수 안에서는 배열의 칸 수를 잴 수 없습니다',
    why: '함수가 받은 것은 배열이 아니라 주소입니다. 칸 수는 따로 넘깁니다.',
    bad: `void show(int a[]) {
    int length = sizeof(a) / 4;
    printf("%d, %d\\n", length, a[0]);
}`,
    good: `void show(int a[], int length) {
    printf("%d, %d\\n", length, a[0]);
}`,
    link: 'topic-07-arrays-strings/#difference',
  },
  {
    id: 'str-compare',
    group: '배열과 문자열',
    find: /comparison with string literal/i,
    message: `warning: comparison with string literal results in unspecified behavior [-Waddress]`,
    mean: '문자열을 ==로 견주었습니다',
    why: '==는 글자가 아니라 주소를 견줍니다. 글자를 견주려면 strcmp를 씁니다.',
    bad: `char word[8] = "cat";
if (word == "cat") {
    printf("same\\n");
}`,
    good: `char word[8] = "cat";
if (strcmp(word, "cat") == 0) {
    printf("same\\n");
}`,
    link: 'topic-07-arrays-strings/#compare',
  },
  {
    id: 'multichar',
    group: '배열과 문자열',
    find: /multi-character|character constant too long/i,
    message: `warning: multi-character character constant [-Wmultichar]`,
    mean: '작은따옴표 안에 글자가 여럿입니다',
    why: '작은따옴표는 글자 하나, 큰따옴표는 문자열입니다.',
    bad: `char c = 'cat';
printf("%c\\n", c);`,
    good: `char c = 'c';
printf("%c\\n", c);`,
    link: 'topic-04-types-arrays/#char',
  },
  {
    id: 'char-from-str',
    group: '배열과 문자열',
    find: /'char' from 'char \*'/i,
    message: `error: initialization of ‘char’ from ‘char *’ makes integer from pointer without a cast [-Wint-conversion]`,
    mean: '글자 하나 자리에 문자열을 넣었습니다',
    why: '큰따옴표를 쓰면 글자가 하나여도 문자열입니다. 작은따옴표로 바꿉니다.',
    bad: `char c = "A";
printf("%c\\n", c);`,
    good: `char c = 'A';
printf("%c\\n", c);`,
    link: 'topic-04-types-arrays/#char',
  },
  {
    id: 'sign-compare',
    group: '배열과 문자열',
    find: /different signedness/i,
    message: `warning: comparison of integer expressions of different signedness: ‘int’ and ‘size_t’ {aka ‘long unsigned int’} [-Wsign-compare]`,
    mean: '부호가 있는 수와 없는 수를 견주었습니다',
    why: 'strlen은 0보다 작아질 수 없는 타입을 돌려줍니다. 길이를 int에 담아 두고 견줍니다.',
    bad: `char word[8] = "cat";
for (int i = 0; i < strlen(word); i++) {
    printf("%c\\n", word[i]);
}`,
    good: `char word[8] = "cat";
int length = strlen(word);
for (int i = 0; i < length; i++) {
    printf("%c\\n", word[i]);
}`,
    link: 'topic-07-arrays-strings/#length',
  },
  {
    id: 'overflow',
    group: '배열과 문자열',
    find: /overflows the destination|writing \d+ bytes? into a region/i,
    message: `warning: ‘__builtin_memcpy’ writing 9 bytes into a region of size 4 overflows the destination [-Wstringop-overflow=]`,
    mean: '배열의 칸보다 긴 글을 넣었습니다',
    why: '끝을 알리는 칸까지 세어 넉넉히 잡습니다. 길이를 컴파일러가 알 수 없을 때는 경고도 나오지 않습니다.',
    bad: `char word[4];
strcpy(word, "elephant");
printf("%s\\n", word);`,
    good: `char word[16];
strcpy(word, "elephant");
printf("%s\\n", word);`,
    link: 'topic-07-arrays-strings/#copy',
  },
  {
    id: 'ptr-from-int',
    group: '포인터와 구조체',
    find: /makes pointer from integer/i,
    message: `error: initialization of ‘int *’ from ‘int’ makes pointer from integer without a cast [-Wint-conversion]`,
    mean: '주소 자리에 값을 넣었습니다',
    why: '포인터에는 주소가 들어갑니다. 변수 앞에 &를 붙입니다.',
    bad: `int n = 3;
int* p = n;
printf("%d\\n", *p);`,
    good: `int n = 3;
int* p = &n;
printf("%d\\n", *p);`,
    link: 'topic-06-pointers/#pointer',
  },
  {
    id: 'int-from-ptr',
    group: '포인터와 구조체',
    find: /(?<!'char' from 'char \*' )makes integer from pointer/i,
    message: `error: initialization of ‘int’ from ‘int *’ makes integer from pointer without a cast [-Wint-conversion]`,
    mean: '값 자리에 주소를 넣었습니다',
    why: '포인터가 가리키는 곳의 값을 꺼내려면 앞에 *를 붙입니다.',
    bad: `int n = 3;
int* p = &n;
int copy = p;
printf("%d\\n", copy);`,
    good: `int n = 3;
int* p = &n;
int copy = *p;
printf("%d\\n", copy);`,
    link: 'topic-06-pointers/#pointer',
  },
  {
    id: 'ptr-type',
    group: '포인터와 구조체',
    find: /incompatible pointer type/i,
    message: `error: initialization of ‘int *’ from incompatible pointer type ‘double *’ [-Wincompatible-pointer-types]`,
    mean: '포인터와 변수의 타입이 다릅니다',
    why: 'int*에는 int 변수의 주소만 적습니다. double의 주소는 double*에 적습니다.',
    bad: `double pi = 3.14;
int* p = &pi;
printf("%d\\n", *p);`,
    good: `double pi = 3.14;
double* p = &pi;
printf("%f\\n", *p);`,
    link: 'topic-06-pointers/#type',
  },
  {
    id: 'unary',
    group: '포인터와 구조체',
    find: /invalid type argument of unary/i,
    message: `error: invalid type argument of unary ‘*’ (have ‘int’)`,
    mean: '포인터가 아닌데 *를 붙였습니다',
    why: '*는 주소를 따라가라는 뜻입니다. int 변수에는 따라갈 주소가 없습니다.',
    bad: `int n = 3;
printf("%d\\n", *n);`,
    good: `int n = 3;
printf("%d\\n", n);`,
    link: 'topic-06-pointers/#mistakes',
  },
  {
    id: 'local-address',
    group: '포인터와 구조체',
    find: /returns address of local/i,
    message: `warning: function returns address of local variable [-Wreturn-local-addr]`,
    mean: '곧 사라질 변수의 주소를 돌려주었습니다',
    why: '함수가 끝나면 그 안의 변수도 사라집니다. 값을 돌려주거나 malloc으로 빌립니다.',
    bad: `int* make(void) {
    int n = 3;
    return &n;
}`,
    good: `int make(void) {
    int n = 3;
    return n;
}`,
    link: 'topic-09-dynamic-memory/#lifetime',
  },
  {
    id: 'no-member',
    group: '포인터와 구조체',
    find: /has no member named/i,
    message: `error: ‘Point’ has no member named ‘z’`,
    mean: '구조체에 그런 이름의 칸이 없습니다',
    why: '칸 이름을 잘못 쳤습니다. 구조체를 만든 곳에서 이름을 확인합니다.',
    bad: `typedef struct {
    int x;
    int y;
} Point;

Point p = {3, 4};
printf("%d\\n", p.z);`,
    good: `typedef struct {
    int x;
    int y;
} Point;

Point p = {3, 4};
printf("%d\\n", p.y);`,
    link: 'topic-08-structs/#define-errors',
  },
  {
    id: 'struct-word',
    group: '포인터와 구조체',
    find: /use 'struct' keyword/i,
    message: `error: unknown type name ‘Point’; use ‘struct’ keyword to refer to the type`,
    mean: 'struct라는 말을 빠뜨렸습니다',
    why: 'typedef로 짧은 이름을 붙이지 않았으면 struct까지 써야 타입 이름입니다.',
    bad: `Point p = {3, 4};
printf("%d\\n", p.x);`,
    good: `struct Point p = {3, 4};
printf("%d\\n", p.x);`,
    link: 'topic-08-structs/#typedef',
  },
  {
    id: 'arrow',
    group: '포인터와 구조체',
    find: /is a pointer; did you mean|invalid type argument of '->'/i,
    message: `error: ‘p’ is a pointer; did you mean to use ‘->’?`,
    mean: '포인터에는 점이 아니라 화살표입니다',
    why: 'p는 구조체가 아니라 구조체의 주소입니다. 주소를 따라가 칸을 고를 때는 ->를 씁니다.',
    bad: `Point a = {3, 4};
Point* p = &a;
printf("%d\\n", p.x);`,
    good: `Point a = {3, 4};
Point* p = &a;
printf("%d\\n", p->x);`,
    link: 'topic-08-structs/#pointer',
  },
  {
    id: 'read-only',
    group: '포인터와 구조체',
    find: /in read-only object|of read-only (?:location|variable|parameter)/i,
    message: `error: assignment of member ‘x’ in read-only object`,
    mean: 'const를 붙인 것을 고치려고 했습니다',
    why: 'const는 고치지 않겠다는 약속입니다. 고쳐야 하는 함수라면 const를 빼고, 아니라면 고치는 줄을 뺍니다.',
    bad: `void moveRight(const Point* p) {
    p->x = p->x + 1;
}`,
    good: `void moveRight(Point* p) {
    p->x = p->x + 1;
}`,
    link: 'topic-08-structs/#pointer',
  },
  {
    id: 'use-after-free',
    group: '포인터와 구조체',
    find: /used after 'free'/i,
    message: `warning: pointer ‘p’ used after ‘free’ [-Wuse-after-free]`,
    mean: '돌려준 메모리를 다시 썼습니다',
    why: 'free한 뒤에는 그 주소를 쓰면 안 됩니다. 다 쓰고 나서 돌려줍니다.',
    bad: `int* p = malloc(sizeof(int));
*p = 3;
free(p);
printf("%d\\n", *p);`,
    good: `int* p = malloc(sizeof(int));
*p = 3;
printf("%d\\n", *p);
free(p);`,
    link: 'topic-09-dynamic-memory/#free',
  },
  {
    id: 'segv',
    group: '실행하다가 죽을 때',
    find: /segmentation fault/i,
    message: `Segmentation fault`,
    mean: '쓰면 안 되는 메모리를 건드렸습니다',
    why: 'NULL이나 엉뚱한 주소를 따라갔습니다. scanf의 &, 배열의 칸 번호, 포인터의 첫 값을 차례로 봅니다.',
    bad: `int* p = NULL;
printf("%d\\n", *p);`,
    good: `int n = 3;
int* p = &n;
printf("%d\\n", *p);`,
    link: 'topic-06-pointers/#null',
  },
  {
    id: 'fpe',
    group: '실행하다가 죽을 때',
    find: /floating point exception/i,
    message: `Floating point exception`,
    mean: '정수를 0으로 나누었습니다',
    why: '실수라는 말이 나오지만 정수 나눗셈에서 생깁니다. 나누는 수가 0이 될 수 있는지 봅니다.',
    bad: `int count = 0;
printf("%d\\n", 10 / count);`,
    good: `int count = 0;
if (count != 0) {
    printf("%d\\n", 10 / count);
}`,
    link: 'topic-02-io-expressions/#mistakes',
  },
  {
    id: 'double-free',
    group: '실행하다가 죽을 때',
    find: /double free/i,
    message: `free(): double free detected in tcache 2`,
    mean: '같은 메모리를 두 번 돌려주었습니다',
    why: 'free는 malloc 한 번에 한 번만 부릅니다. 돌려준 뒤 NULL을 넣어 두면 두 번째 free가 해를 끼치지 않습니다.',
    bad: `int* p = malloc(sizeof(int));
int* q = p;
free(p);
free(q);`,
    good: `int* p = malloc(sizeof(int));
free(p);
p = NULL;
free(p);`,
    link: 'topic-09-dynamic-memory/#free',
  },
];
