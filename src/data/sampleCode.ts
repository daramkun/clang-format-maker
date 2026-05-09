export const sampleCode = `#include "zeta.h"
#include "alpha.h"

namespace demo {
class Formatter {
public:
Formatter();
void setValue(int* value) { if (value) current_ = value; }

private:
int* current_;
};

int main() {
if (true) { return 0; }
return 1;
}
} // namespace demo
`;
