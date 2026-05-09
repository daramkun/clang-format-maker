export const sampleCode = `#include "zeta/widget.h"
#include <vector>
#include "alpha/core.h"
#include <map>
#include <string>

#define TRACE_VALUE(name,value) do { if (value) log(name,value); } while(false)
#define FOR_EACH_ITEM(item, items) for (auto& item : items)

namespace demo::format {
template <typename T> concept Printable = requires(T value) { value.toString(); };

enum class Mode { fast, safe, experimental };

struct Row { int id; const char* name; double weight; };
Row rows[] = {{1,"alpha",1.0},{22,"beta",12.5},{333,"gamma",4.25}};

class Formatter final {
public:
Formatter(std::string name,int* current,const std::vector<Row>& rows) : name_(std::move(name)), current_(current), rows_(rows) {}
template <Printable T> auto render(T&& value) const -> std::string { return value.toString(); }
void setValue(int* value) { if(value) current_=value; else current_=nullptr; }
void process(std::map<std::string,std::vector<int>>& buckets) const {
FOR_EACH_ITEM(entry,buckets) {
auto transformed = [this,&entry](int index) { return name_ + ":" + entry.first + ":" + std::to_string(index); };
switch(entry.second.size()) { case 0: break; case 1: TRACE_VALUE(entry.first.c_str(), current_); break; default: for (auto number : entry.second) { if (number > 100 && number < 200) log(transformed(number).c_str(), &number); } }
}
}

private:
static void log(const char* label, const int* value);
std::string name_;
int* current_;
std::vector<Row> rows_;
};

auto makeFormatter() -> Formatter {
std::vector<Row> defaults = {{1,"one",1.0},{2,"two",2.0},{3,"three",3.0}};
int seed = 42;
return Formatter("demo",&seed,defaults);
}

const char* shaderSource = R"cpp(
int add(int left,int right){return left+right;}
)cpp";
} // namespace demo::format
`;
