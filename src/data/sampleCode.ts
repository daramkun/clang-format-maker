export const sampleCode = `#include "zeta/widget.h"
#include <algorithm>
#include "alpha/core.h"
#include <array>
#include <map>
#include <memory>
#include <optional>
#include <string>
#include <string_view>
#include <tuple>
#include <vector>

#define TRACE_VALUE(name,value) do { if (value) log(name,value); } while(false)
#define REGISTER_HANDLER(id,fn) registry().emplace(id,fn)
#define BUILD_MESSAGE(out,prefix,value) \\
  out << prefix << ":" << value << ":" << __LINE__

namespace demo { namespace format {
// Concepts stay intentionally compact to exercise short declaration options.
template <typename T> concept Printable = requires(T value) { value.toString(); };
template <typename T> concept ContainerLike = requires(T value) { value.begin(); value.end(); };

enum class Mode : unsigned { fast, safe, experimental, maintenance };

// Bit fields make consecutive alignment choices visible.
struct Flags {
unsigned hasName : 1;  // row contains a display name
unsigned hasValue : 1; // row contains a numeric value
unsigned isDirty : 1;  // row was updated after loading
unsigned reserved : 5; // reserved for future flags
};

/* The row layout intentionally mixes pointers, scalars, and enums so that
   declaration alignment and pointer alignment are easy to compare. */
struct Row { int id; const char* name; double weight; Mode mode; };
Row rows[] = {{1,"alpha",1.0,Mode::fast},{22,"beta",12.5,Mode::safe},{333,"gamma",4.25,Mode::experimental}};

/// Common interface used by preview formatter examples.
class FormatterBase {
public:
virtual ~FormatterBase() = default;
virtual std::string name() const = 0;
};

class Formatter final : public FormatterBase {
public:
Formatter(std::string name,int* current,const std::vector<Row>& rows,std::optional<Mode> mode) : name_(std::move(name)), current_(current), rows_(rows), mode_(mode.value_or(Mode::safe)) {}
std::string name() const override { return name_; }
template <Printable T> auto render(T&& value) const -> std::string { return value.toString(); }
template <ContainerLike T> void appendAll(T&& values) requires(sizeof(T)>0) { for (auto&& value : values) append(value); }
// Keep this branch dense so short-if and comment spacing options both apply.
void setValue(int* value) { if(value) current_=value; else current_=nullptr; }
void setReference(const int& value,const int * fallback) { current_=value>0?const_cast<int*>(&value):const_cast<int*>(fallback); }
auto operator()(const Row& row) const -> std::string { return formatRow(row.id,row.name,row.weight,row.mode); }
void process(std::map<std::string,std::vector<int>>& buckets) const {
for (auto& [name,values] : buckets) {
auto transformed = [this,&name](int index) { return name_ + ":" + name + ":" + std::to_string(index); };
// This switch covers short case labels, loop wrapping, and trailing comments.
switch(values.size()) { case 0: break; case 1: TRACE_VALUE(name.c_str(), current_); break; default: for (auto number : values) { if (number > 100 && number < 200) log(transformed(number).c_str(), &number); } }
}
}

private:
static std::string formatRow(int id,const char* name,double weight,Mode mode);
static void log(const char* label, const int* value); // diagnostic sink
void append(int value);                              // queue integer
void append(std::string_view value);                 // queue text
std::string name_;
int* current_;
Mode mode_;
std::vector<Row> rows_;
};

auto makeFormatter() -> Formatter {
std::vector<Row> defaults = {{1,"one",1.0,Mode::fast},{2,"two",2.0,Mode::safe},{3,"three",3.0,Mode::maintenance}};
int seed = 42;
int* pointer = &seed;
int & reference = seed;
auto formatter = Formatter("demo",pointer,defaults,reference > 0 ? std::optional<Mode>(Mode::safe) : std::nullopt);
int a=1;
int longerName=22;
int almostRidiculouslyLongName=333;
a += seed;                         // short assignment
longerName += seed;                // medium assignment
almostRidiculouslyLongName += seed; // long assignment
return formatter;
}

auto calculateScore(const Formatter& formatter,const std::vector<Row>& inputRows) -> std::tuple<int,double,std::string> {
// A deliberately long list helps column limit and bin packing settings show up.
auto weights = std::array<double,24>{1.0,2.0,3.0,4.0,5.0,6.0,7.0,8.0,9.0,10.0,11.0,12.0,13.0,14.0,15.0,16.0,17.0,18.0,19.0,20.0,21.0,22.0,23.0,24.0};
auto score = 0;
for (const auto& row : inputRows) { score += row.id > 100 ? row.id : static_cast<int>(row.weight); }
return std::make_tuple(score,weights.front(),formatter(inputRows.empty()?Row{0,"empty",0.0,Mode::safe}:inputRows.front()));
}

void callSites(Formatter& formatter) {
REGISTER_HANDLER("primary",[&formatter](const Row& row) { return formatter(row); });
auto message = formatter(Row{7,"seven",7.0,Mode::experimental}) + formatter(Row{8,"eight",8.0,Mode::maintenance}) + formatter(Row{9,"nine",9.0,Mode::safe});
auto nested = ((((message.size() + 1) * 2) / 3) > 4) ? message : std::string("fallback");
(void)nested;
}

const char* shaderSource = R"cpp(
int add(int left,int right){return left+right;}
)cpp";
}} // namespace demo::format
`;
