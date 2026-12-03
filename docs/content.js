'use strict';
const MODULES=[{id:'selector',name:'Selector',icon:'{ }',desc:'Chọn đúng phần tử',color:'blue'},{id:'properties',name:'Properties',icon:'Aa',desc:'Tạo phong cách',color:'green'},{id:'layout',name:'Layout',icon:'▦',desc:'Sắp xếp không gian',color:'orange'}];
const DEMO_HTML='<section class="gallery"><article class="card"><span class="tag">CƠ BẢN</span><h3>Selector</h3><p>Chọn đúng phần tử.</p></article><article class="card featured" id="spotlight"><span class="tag">NỔI BẬT</span><h3>Properties</h3><p>Tạo nên phong cách.</p></article><article class="card"><span class="tag">THỰC HÀNH</span><h3>Layout</h3><p>Sắp xếp không gian.</p></article></section>';
const TILES='<div class="stage"><div class="tile">A</div><div class="tile">B</div><div class="tile">C</div><div class="tile">D</div><div class="tile">E</div><div class="tile">F</div></div>';
const LESSONS=[];
function lesson(id,module,title,level,summary,bullets,css,html,lab,check,selectors=[]){LESSONS.push({id,module,title,level,summary,bullets,css,html:html||DEMO_HTML,lab,check,selectors});}
lesson('s1','selector','Chọn đúng phần tử','Cơ bản','CSS bắt đầu bằng một câu hỏi: bạn muốn thay đổi phần tử nào?',[
'Một quy tắc gồm selector và khối khai báo: .card { color: blue; }. Selector chọn phần tử, property quyết định điều thay đổi, value là giá trị mới.',
'Chọn theo thẻ bằng tên thẻ (article); chọn class bằng dấu chấm (.card); chọn ID bằng dấu # (#spotlight). Một phần tử có thể mang nhiều class; ID cần duy nhất trong tài liệu.',
'Thử .card rồi .featured: số phần tử khớp thay đổi ngay. Đổi tên class trong selector sẽ không tự đổi HTML.'
],'.card.featured {\n  background: #2359d8;\n  color: white;\n  border-radius: 16px;\n}',null,'selector','s01',['.card','.featured','#spotlight','article','h3','.card.featured']);
lesson('s2','selector','Quan hệ & combinator','Cơ bản','Dấu cách, >, + và ~ mô tả những quan hệ khác nhau trong cây HTML.',[
'.card p chọn mọi p là hậu duệ của .card; .card > p chỉ chọn p là con trực tiếp.',
'h3 + p chọn p đứng ngay sau h3 và có cùng cha; h3 ~ p chọn các p cùng cha đứng sau h3.',
'Dấu phẩy tạo danh sách selector: h3, p chọn cả hai nhóm. .card.featured không có dấu cách nghĩa là một phần tử có đồng thời hai class.'
],'.card > h3 {\n  color: #2359d8;\n  text-decoration: underline;\n}',null,'selector','s05',['.card > h3','.card p','h3 + p','h3 ~ p','h3, p','.card.featured']);
lesson('s3','selector','Selector thuộc tính','Cơ bản','Nhắm vào dữ liệu HTML bằng cặp dấu ngoặc vuông.',[
'[data-level] chọn phần tử có thuộc tính; [data-level="pro"] yêu cầu giá trị đúng bằng pro.',
'[href^="https"] kiểm tra bắt đầu; [href$=".pdf"] kiểm tra kết thúc; [class~="card"] kiểm tra một từ trong danh sách.',
'Giá trị thuộc tính thường phân biệt hoa thường; thêm cờ i để so sánh không phân biệt hoa thường khi phù hợp.'
],'[data-level="pro"] {\n  background: #d9f5e7;\n  border: 2px solid #166347;\n}','<div class="gallery"><article class="card" data-level="basic"><h3>Cơ bản</h3></article><article class="card" data-level="pro"><h3>Nâng cao</h3></article><article class="card" data-level="basic"><h3>Ôn tập</h3></article></div>','selector','s09',['[data-level]','[data-level="pro"]','[class~="card"]','[data-level^="b"]']);
lesson('s4','selector','Pseudo-class: chọn trạng thái','Trung cấp','Chọn theo vị trí, trạng thái hoặc tương tác mà không thêm class.',[
':first-child và :last-child xét vị trí giữa tất cả phần tử anh em. :nth-child(2n) chọn các vị trí chẵn, bắt đầu đếm từ 1.',
':hover khi con trỏ ở trên phần tử; :focus-visible thể hiện tiêu điểm bàn phím. Hãy hỗ trợ cả bàn phím, không chỉ chuột.',
':not(.featured) loại phần tử khớp .featured. Pseudo-class thường đóng góp vào cột class trong specificity.'
],'.card:nth-child(2n) {\n  background: #d9f5e7;\n  transform: translateY(-5px);\n}',null,'selector','s11',['.card:first-child','.card:last-child','.card:nth-child(2n)','.card:not(.featured)', '.card:hover']);
lesson('s5','selector','Pseudo-element: tạo chi tiết','Trung cấp','Trang trí một phần của phần tử bằng ::before, ::after và ::first-letter.',[
'::before và ::after tạo hộp trước hoặc sau nội dung. Cần khai báo content để chúng xuất hiện trong trường hợp thông thường.',
'Pseudo-element không phải node HTML riêng, nên querySelectorAll không đếm được chúng. Không dùng số node DOM để đếm pseudo-element.',
'Không đặt thông tin thiết yếu chỉ trong content. Nội dung chính và tên truy cập cần nằm trong HTML.'
],'.card::before {\n  content: "{ CSS }";\n  display: block;\n  color: #2359d8;\n  font-weight: 800;\n  margin-bottom: 12px;\n}',null,'editor','s13');
lesson('s6','selector','Đấu trường specificity','Trung cấp','Dự đoán khai báo nào thắng khi nhiều selector cùng tác động.',[
'Trong cùng nguồn, mức quan trọng và lớp cascade, so sánh ba cột (ID, class/thuộc tính/pseudo-class, thẻ/pseudo-element) theo thứ tự từ trái sang phải.',
'#spotlight có (1,0,0); .gallery .card có (0,2,0); article.card có (0,1,1). Không quy đổi thành một số thập phân vì số class không thể vượt cột ID.',
'Nếu specificity bằng nhau, thứ tự nguồn thường quyết định. Cascade còn xét origin, !important và layer trước specificity; không thể chỉ đếm selector trong mọi tình huống.'
],'.gallery .card {\n  background: #d9f5e7;\n}\n#spotlight {\n  background: #ffcc77;\n}\n.card {\n  background: #e2eafa;\n}',null,'editor','s15');
lesson('s7','selector',':is(), :where() & :has()','Nâng cao','Viết selector linh hoạt và giữ độ ưu tiên trong tầm kiểm soát.',[
':is(h3, p) gộp các khả năng. :where(h3, p) khớp tương tự nhưng luôn có specificity (0,0,0) cho toàn bộ :where().',
':is(), :not() và :has() nhận specificity của đối số có độ ưu tiên cao nhất, không cộng tất cả đối số.',
'.card:has(.tag) chọn card có hậu duệ .tag. :has(> h3) giới hạn quan hệ con trực tiếp. Đây là chọn theo quan hệ, không phải thay đổi cây HTML.'
],'.card:has(.tag) {\n  border: 2px solid #2359d8;\n}\n:where(.card) h3 {\n  color: #2359d8;\n}',null,'selector','s19',['.card:has(.tag)',':is(h3, p)',':where(.featured)','.card:not(.featured)', '.card:has(> h3)']);
lesson('s8','selector','Cascade, kế thừa & layer','Nâng cao','Kết nối selector với quy trình trình duyệt chọn giá trị cuối cùng.',[
'color và font-family thường được kế thừa; margin và padding thường không. inherit yêu cầu kế thừa, initial lấy giá trị khởi đầu, unset chọn theo tính kế thừa của thuộc tính.',
'Với khai báo normal cùng origin, layer xuất hiện sau thắng layer trước; khai báo ngoài layer thắng khai báo trong layer. Specificity được xét bên trong lớp ưu tiên đã được chọn.',
'!important không làm tăng specificity. Nó đổi mức ưu tiên cascade; thứ tự layer của khai báo important bị đảo ngược. Tránh dùng nó như cách sửa mọi xung đột.'
],'@layer base, theme;\n@layer base {\n  #spotlight { background: #ffcc77; }\n}\n@layer theme {\n  .card { background: #d9f5e7; }\n}',null,'editor','s23');
lesson('p1','properties','Property, value & đơn vị','Cơ bản','Một thay đổi nhỏ trong giá trị có thể tạo khác biệt lớn trên màn hình.',[
'Cú pháp là property: value; đặt trong { }. Trình duyệt thường bỏ qua khai báo có property hoặc value không hợp lệ và tiếp tục đọc khai báo khác.',
'px là pixel CSS, rem dựa vào font-size của phần tử gốc, em phụ thuộc ngữ cảnh (font-size dựa vào cha, các độ dài khác thường dựa vào cỡ chữ của chính phần tử).',
'% phụ thuộc thuộc tính và containing block. Không thể giả định mọi phần trăm đều dựa trên viewport.'
],'.card {\n  font-size: 1rem;\n  padding: 1.25rem;\n  border-radius: 12px;\n}',null,'editor','p01');
lesson('p2','properties','Chạm vào Box model','Cơ bản','Nhìn rõ bốn lớp: content, padding, border và margin.',[
'Content là phần nội dung; padding nằm giữa content và border; margin tạo khoảng cách bên ngoài border.',
'Với content-box, width chỉ đo content. Hộp width:180px; padding:20px; border:4px có bề rộng border-box là 228px.',
'Với border-box, width đã bao gồm padding và border. Margin luôn ở ngoài width. Kéo thanh trượt để quan sát kích thước thực.'
],'.box {\n  width: 180px;\n  padding: 20px;\n  border: 4px solid #2359d8;\n  margin: 12px;\n  box-sizing: content-box;\n}','<div class="box">Nội dung<br>width: 180px</div>','box','p04');
lesson('p3','properties','Chữ có nhịp điệu','Cơ bản','Điều khiển khả năng đọc bằng cỡ chữ, chiều cao dòng và độ dài đoạn.',[
'font-size quyết định cỡ chữ; font-weight quyết định độ đậm. line-height không đơn vị giúp nhịp dòng tỉ lệ với cỡ chữ của phần tử nhận kế thừa.',
'max-width: 60ch giới hạn độ dài đoạn theo xấp xỉ độ rộng kí tự 0. text-align không căn giữa chính hộp chứa.',
'font-family nên có phương án dự phòng. Dùng đơn vị tương đối và không khóa khả năng phóng to của người đọc.'
],'.reading {\n  font-size: 18px;\n  line-height: 1.7;\n  font-weight: 500;\n  max-width: 45ch;\n  color: #2359d8;\n}','<div class="reading">CSS không chỉ làm trang web đẹp hơn. Khoảng cách dòng, cỡ chữ và độ dài đoạn giúp người đọc hiểu nội dung dễ hơn.</div>','text','p07');
lesson('p4','properties','Màu, nền & đường viền','Cơ bản','Tách màu chữ, nền và viền để tạo phân cấp thị giác.',[
'color thay đổi màu chữ; background-color thay đổi nền. border là shorthand cho độ dày, kiểu và màu viền.',
'Có thể viết màu bằng hex, rgb() hoặc hsl(). Kênh alpha làm màu trong suốt; opacity tác động lên cả phần tử cùng toàn bộ nội dung con.',
'border-radius bo góc; box-shadow tạo bóng nhưng không chiếm thêm diện tích bố cục. Đảm bảo tương phản chữ với nền, không chỉ phối màu theo cảm giác.'
],'.card {\n  color: #17243b;\n  background: #d9f5e7;\n  border: 2px solid #166347;\n  border-radius: 18px;\n  box-shadow: 4px 4px 0 #b6dfca;\n}',null,'color','p10');
lesson('p5','properties','Kích thước & overflow','Trung cấp','Hộp nhỏ hơn nội dung: điều gì sẽ xảy ra?',[
'min-width và max-width ràng buộc width. max-width:100% giúp ảnh không vượt hộp chứa khi kích thước của hộp đã được xác định.',
'overflow:hidden cắt nội dung thừa; auto cung cấp cuộn khi cần. overflow:visible mặc định cho phép nội dung tràn ra trong nhiều hộp thông thường.',
'Trong Flexbox hoặc Grid, min-width:auto có thể giữ kích thước nội dung tối thiểu. min-width:0 cho item thường giúp nó co lại; overflow-wrap:anywhere giúp bẻ chuỗi dài.'
],'.reading {\n  width: 200px;\n  height: 95px;\n  overflow: auto;\n  padding: 15px;\n  background: #d9f5e7;\n}','<div class="reading">Nội dung này dài hơn hộp chứa. Hãy đổi overflow thành hidden, visible rồi auto. Bạn đang nhìn cách trình duyệt xử lý nội dung tràn. Luôn cân nhắc việc người dùng có đọc được toàn bộ thông tin hay không.</div>','editor','p13');
lesson('p6','properties','Biến, calc() & clamp()','Trung cấp','Thiết lập một hệ thống thay vì lặp lại từng giá trị.',[
'Custom property bắt đầu bằng --. Khai báo --accent ở :root rồi dùng var(--accent, blue); đối số thứ hai là fallback khi biến thiếu hoặc không dùng được.',
'calc() kết hợp phép tính và đơn vị; viết khoảng trắng quanh + và -, ví dụ calc(100% - 2rem).',
'clamp(min, preferred, max) giữ giá trị trong một khoảng khi min không lớn hơn max, như font-size:clamp(1rem, 3vw, 2rem). Biến được kế thừa theo cây DOM trừ khi được đăng ký khác bằng @property.'
],':root {\n  --accent: #2359d8;\n}\n.card {\n  border: 2px solid var(--accent);\n}\nh3 {\n  color: var(--accent);\n  font-size: clamp(16px, 3vw, 26px);\n}',null,'editor','p16');
lesson('p7','properties','Transform & transition','Trung cấp','Cho thay đổi một khoảng thời gian để người học quan sát được.',[
'Transform translate, rotate và scale thay đổi cách hộp được vẽ, không sắp xếp lại vị trí các hộp xung quanh trong luồng thông thường.',
'Transition cần một thuộc tính có thể chuyển tiếp, thời lượng và thay đổi trạng thái. Thử đưa chuột hoặc dùng Tab để focus card bên dưới.',
'Ưu tiên chỉ định thuộc tính cần chuyển tiếp. Hạn chế chuyển động bằng prefers-reduced-motion cho người có nhu cầu giảm hiệu ứng.'
],'.card {\n  transition: transform 250ms ease;\n}\n.card:hover, .card:focus-visible {\n  transform: translateY(-8px) rotate(-2deg);\n}','<div class="gallery"><article class="card" tabindex="0"><h3>Chạm hoặc Tab</h3><p>Quan sát chuyển động.</p></article><article class="card" tabindex="0"><h3>Thử cùng tôi</h3><p>Đổi 250ms thành 800ms.</p></article></div>','editor','p19');
lesson('p8','properties','Keyframes & chuyển động có ích','Nâng cao','Tạo một chuỗi trạng thái có chủ đích và có lối tắt giảm chuyển động.',[
'@keyframes mô tả các mốc như 0%, 50%, 100%. animation gắn tên chuỗi, thời lượng, timing và số lần lặp vào phần tử.',
'Animation khác transition: có thể tự chạy mà không cần đổi trạng thái bên ngoài. Không dùng hiệu ứng làm điều kiện duy nhất để hiểu nội dung.',
'Dùng prefers-reduced-motion: reduce để tắt hoặc giảm animation. Thí nghiệm bên dưới chỉ chạy ba lượt; nhấn Khôi phục để xem lại.'
],'@keyframes pulse {\n  50% { transform: scale(1.07); }\n}\n.card.featured {\n  animation: pulse 1s ease-in-out 3;\n}\n@media (prefers-reduced-motion: reduce) {\n  .card { animation: none; }\n}',null,'editor','p22');
lesson('l1','layout','Luồng trang & display','Cơ bản','Hiểu cách hộp xuất hiện trước khi dùng Flexbox hay Grid.',[
'Trong normal flow, các hộp block xếp theo trục block; nội dung inline chảy trong các dòng chữ. Với writing-mode ngang phổ biến, block thường xếp từ trên xuống.',
'display:block, inline và inline-block thay đổi cách hộp tham gia bố cục. width không áp dụng như mong đợi cho phần tử inline không thay thế thông thường.',
'display:none loại hộp khỏi bố cục; visibility:hidden giữ chỗ nhưng ẩn cách vẽ. Không dùng chúng tùy tiện với nội dung cần truy cập.'
],'.tile {\n  display: inline-block;\n  width: 70px;\n  margin: 5px;\n}',TILES,'editor','l01');
lesson('l2','layout','Flexbox: hai trục, một hướng','Cơ bản','Xoay trục chính và quan sát sự thay đổi của cách căn chỉnh.',[
'display:flex tạo flex container; các con trực tiếp thành flex item. Flexbox chủ yếu giải quyết bố cục một chiều, dù có thể wrap sang nhiều dòng.',
'justify-content phân phối khoảng trống theo trục chính; align-items căn item theo trục chéo. flex-direction:column làm trục chính đổi sang hướng cột trong writing-mode ngang.',
'align-content căn các dòng flex khi có nhiều dòng và có khoảng trống theo trục chéo; nó khác align-items. Thử row rồi column và xem lại trục.'
],'.stage {\n  display: flex;\n  flex-direction: row;\n  justify-content: space-between;\n  align-items: center;\n  gap: 10px;\n  min-height: 180px;\n}',TILES,'flex','l04');
lesson('l3','layout','Flex: co, giãn & xuống dòng','Trung cấp','Đừng cố chữa mọi bố cục bằng width cố định.',[
'flex-grow phân chia phần khoảng trống còn lại theo tỉ lệ, không khẳng định tỉ lệ chiều rộng cuối cùng. flex-shrink và flex-basis cũng tác động.',
'flex:1 1 120px nghĩa là grow=1, shrink=1, basis=120px. flex-wrap:wrap cho phép các item chuyển sang dòng mới.',
'gap tạo khoảng cách giữa item. min-width:0 giúp item co nhỏ khi nội dung dài làm kích thước tối thiểu mặc định cản trở.'
],'.stage {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 12px;\n}\n.tile {\n  flex: 1 1 120px;\n  min-width: 0;\n}',TILES,'editor','l07');
lesson('l4','layout','Grid: nghĩ bằng hàng & cột','Cơ bản','Dựng một lưới hai chiều bằng vài dòng khai báo.',[
'display:grid tạo grid container; grid-template-columns và grid-template-rows xác định track. Các con trực tiếp trở thành grid item.',
'grid-template-columns:repeat(3, 1fr) tạo ba track phân chia không gian khả dụng theo tỉ lệ; nội dung tối thiểu có thể ảnh hưởng. minmax(0,1fr) cho phép track co nhỏ hơn min-content.',
'gap tạo khoảng trống giữa các track. Dùng thanh số cột và khoảng cách để nhìn rõ thay đổi.'
],'.stage {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 12px;\n}',TILES,'grid','l10');
lesson('l5','layout','Grid span & template areas','Trung cấp','Cho nội dung quan trọng thêm không gian và đặt tên vùng bố cục.',[
'grid-column:span 2 khiến item chiếm hai cột; grid-column:1 / -1 kéo từ đường lưới đầu tới đường cuối của explicit grid.',
'grid-template-areas đặt tên vùng. Mỗi vùng có cùng tên phải tạo thành một hình chữ nhật; dấu chấm biểu thị ô trống.',
'Thứ tự thị giác khác thứ tự DOM có thể gây khó khi dùng bàn phím. Giữ cấu trúc HTML theo thứ tự đọc hợp lý.'
],'.stage {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 12px;\n}\n.tile:first-child {\n  grid-column: span 2;\n  background: #2359d8;\n  color: white;\n}',TILES,'editor','l13');
lesson('l6','layout','Position & stacking context','Trung cấp','Định vị cần biết hộp đang lấy ai làm mốc.',[
'position:relative giữ chỗ trong luồng và cho phép dịch chuyển. absolute rời normal flow, thường lấy padding box của tổ tiên gần nhất có position khác static làm containing block.',
'Các thuộc tính như transform cũng có thể tạo containing block; fixed thường bám viewport nhưng có ngoại lệ. sticky cần một ngưỡng inset như top và không gian để di chuyển.',
'z-index không phải số xếp hạng toàn cục. Stacking context, chẳng hạn do transform hoặc opacity<1, giới hạn việc các lớp con vượt ra ngoài ngữ cảnh cha.'
],'.position-demo {\n  position: relative;\n  height: 170px;\n  background: #dfeafa;\n  border-radius: 12px;\n}\n.badge {\n  position: absolute;\n  top: 15px;\n  right: 15px;\n  background: #2359d8;\n  color: white;\n  padding: 12px;\n}', '<div class="position-demo">Hộp cha: position relative<span class="badge">Tôi bám góc phải</span></div>','editor','l16');
lesson('l7','layout','Responsive: đổi theo không gian','Nâng cao','Một trang tốt thích nghi với chỗ được cấp cho nó.',[
'Viết kiểu cho màn hình nhỏ trước rồi dùng @media(min-width:...) để mở rộng là một cách tiếp cận mobile-first. Breakpoint nên theo nội dung, không theo tên thiết bị.',
'Media query thông thường xét viewport. Container query có thể xét kích thước container đã khai báo container-type:inline-size, giúp component phản ứng theo vùng chứa.',
'Trong iframe thí nghiệm, media query dùng viewport của chính iframe. Bấm Khung nhỏ để kiểm chứng ba cột trở thành một cột.'
],'.gallery {\n  display: grid;\n  grid-template-columns: 1fr;\n  gap: 12px;\n}\n@media (min-width: 420px) {\n  .gallery {\n    grid-template-columns: repeat(3, minmax(0, 1fr));\n  }\n}',null,'responsive','l19');
lesson('l8','layout','Bố cục tự thích nghi','Nâng cao','Kết hợp selector, biến và Grid để tạo một thư viện card linh hoạt.',[
'repeat(auto-fit,minmax(...)) có thể tạo lưới thích nghi mà không liệt kê mọi breakpoint. auto-fit thu gọn track trống; auto-fill giữ các track trống được tạo ra.',
'minmax(min(100%, 160px), 1fr) tránh track tối thiểu 160px làm tràn container hẹp hơn 160px. Kích thước nội dung vẫn cần được kiểm soát.',
'Dùng selector đúng mục tiêu, biến để thống nhất màu, và layout theo nội dung. Đọc kết quả ở cả khung rộng và khung nhỏ trước khi hoàn tất.'
],':root { --accent: #2359d8; }\n.gallery {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(min(100%, 160px), 1fr));\n  gap: 12px;\n}\n.card { min-width: 0; }\n.card.featured {\n  border: 2px solid var(--accent);\n}\nh3 { color: var(--accent); }',null,'responsive','l23');
const BANK=[];
function q(id,topic,level,text,correct,wrong1,wrong2,wrong3,explain,code=''){BANK.push({id,topic,level,text,options:[correct,wrong1,wrong2,wrong3],answer:0,explain,code});}
q('s01','selector',1,'Selector nào chọn tất cả phần tử có class card?','.card','#card','card','@card','Dấu chấm đứng trước tên class; dấu # dùng cho ID.');
q('s02','selector',1,'Selector nào chọn phần tử có id="spotlight"?','#spotlight','.spotlight','spotlight','[class="spotlight"]','ID được chọn bằng dấu #. ID cần duy nhất trong tài liệu.');
q('s03','selector',1,'Selector h3 chọn gì?','Mọi phần tử h3','Mọi phần tử có class h3','Phần tử thứ ba','Chỉ h3 đầu tiên','Tên thẻ là type selector; không có dấu chấm hay dấu #.');
q('s04','selector',1,'Selector .card.featured yêu cầu điều gì?','Một phần tử có cả hai class','featured nằm trong card','card nằm trong featured','Hai phần tử bất kỳ','Hai class viết liền không dấu cách cùng ràng buộc một phần tử.');
q('s05','selector',1,'Selector .menu > li chọn gì?','li là con trực tiếp của .menu','Mọi li ở bất kỳ cấp nào','li đứng sau .menu','Chính phần tử .menu','Dấu > là combinator con trực tiếp; dấu cách mới là hậu duệ mọi cấp.');
q('s06','selector',1,'Selector h2 + p chọn p nào?','p liền sau h2 và cùng cha','Mọi p đứng sau h2','p nằm trong h2','p ngay trước h2','Dấu + chọn phần tử anh em liền kề đứng sau.');
q('s07','selector',1,'Muốn chọn cả h1 và h2, viết thế nào?','h1, h2','h1 h2','h1 + h2','h1.h2','Dấu phẩy tạo một danh sách selector độc lập.');
q('s08','selector',1,'Ký hiệu * là gì?','Universal selector','ID selector','Class selector','Một khai báo quan trọng','Universal selector khớp mọi phần tử trong phạm vi selector.');
q('s09','selector',2,'Selector nào chọn input có type="email"?','input[type="email"]','input.email','input#email','input:email','Attribute selector dùng ngoặc vuông và có thể kiểm tra giá trị bằng =.');
q('s10','selector',2,'[href^="https"] kiểm tra điều gì?','Giá trị bắt đầu bằng https','Giá trị kết thúc bằng https','Giá trị đúng bằng https','Có class https','Toán tử ^= kiểm tra tiền tố; $= kiểm tra hậu tố.');
q('s11','selector',2,':nth-child(2n) chọn các vị trí nào?','2, 4, 6, ...','1, 3, 5, ...','Chỉ phần tử thứ 2','Hai phần tử đầu','Vị trí child được đếm từ 1, xét các phần tử anh em. 2n tương ứng vị trí chẵn.');
q('s12','selector',2,'Selector nào loại trừ các card có class disabled?','.card:not(.disabled)','.card .disabled','.card:disabled-only','.card + .disabled',':not() phủ định điều kiện bên trong nó.');
q('s13','selector',2,'::before thường cần khai báo nào để tạo nội dung?','content','before-text','text-value','prepend','content là thuộc tính tạo nội dung cho ::before và ::after trong trường hợp thông thường.');
q('s14','selector',2,'Selector nào giúp thể hiện focus bàn phím?','button:focus-visible','button::keyboard','button:hover-only','button:tabbed',':focus-visible thường hiển thị chỉ báo focus khi cần, chẳng hạn khi điều hướng bằng bàn phím.');
q('s15','selector',2,'Trong cùng layer, origin và mức normal, specificity nào cao nhất?','#app','.page .card','article.card','article p','#app có (1,0,0); cột ID thắng trước khi so sánh cột class và thẻ.');
q('s16','selector',2,'Specificity của article.card:hover là bao nhiêu?','(0,2,1)','(1,1,1)','(0,1,2)','(0,3,0)','.card và :hover đóng góp hai ở cột class; article đóng góp một ở cột thẻ.');
q('s17','selector',3,'Specificity của :where(#app .card) là bao nhiêu?','(0,0,0)','(1,1,0)','(0,1,0)','(1,0,0)',':where() và toàn bộ đối số của nó luôn có specificity bằng không.');
q('s18','selector',3,'Specificity của :is(#app, .card) là bao nhiêu?','(1,0,0)','(1,1,0)','(0,1,0)','(0,0,0)',':is() lấy specificity cao nhất trong danh sách đối số; không cộng tất cả đối số.');
q('s19','selector',3,'Selector nào chọn .card có phần tử con trực tiếp img?','.card:has(> img)','.card > img','img:parent(.card)','.card::has(img)',':has(> img) chọn chính card dựa trên quan hệ con trực tiếp. .card > img chọn ảnh.');
q('s20','selector',3,'Hai quy tắc cùng origin, layer, mức normal và specificity; quy tắc nào thường thắng?','Khai báo xuất hiện sau','Khai báo xuất hiện trước','Selector dài hơn','Tên class theo bảng chữ cái','Khi các yếu tố cascade trước đó bằng nhau, thứ tự xuất hiện giải quyết xung đột.');
q('s21','selector',3,'Thuộc tính nào thường được kế thừa?','color','margin','padding','border-width','color và các thuộc tính font thường kế thừa; margin, padding và border-width thường không.');
q('s22','selector',3,'!important tác động như thế nào?','Đổi mức ưu tiên cascade','Tăng cột ID thêm 1','Biến selector thành inline','Luôn thắng mọi origin','!important là cơ chế cascade, không phải điểm specificity; origin và layer vẫn có vai trò.');
q('s23','selector',3,'Với normal declarations cùng origin, quy tắc nào thắng?','Khai báo normal ngoài layer','Khai báo trong layer đầu tiên','Khai báo trong layer có tên dài nhất','Quy tắc có nhiều dấu cách nhất','Khai báo normal không thuộc layer có ưu tiên trên normal declarations trong layer; với important, thứ tự layer đảo ngược.');
q('s24','selector',3,'Specificity của .card:not(#hidden) là gì?','(1,1,0)','(0,2,0)','(0,1,0)','(1,0,0)','.card đóng góp (0,1,0); :not() nhận độ ưu tiên từ đối số #hidden là (1,0,0).');
q('p01','properties',1,'Cú pháp khai báo CSS nào đúng?','color: blue;','color = blue;','color -> blue;','blue: color;','Một khai báo gồm tên thuộc tính, dấu hai chấm, giá trị và thường kết thúc bằng dấu chấm phẩy.');
q('p02','properties',1,'Thuộc tính nào đổi màu chữ?','color','background-color','font-paint','text-background','color đặt màu tiền cảnh, thường là màu chữ.');
q('p03','properties',1,'1rem thường dựa trên cỡ chữ của đâu?','Phần tử gốc html','Phần tử cha trực tiếp','Chiều rộng viewport','Chiều cao ảnh','rem tham chiếu cỡ chữ phần tử gốc, giúp thiết lập tỉ lệ nhất quán.');
q('p04','properties',1,'Padding nằm ở đâu?','Giữa content và border','Bên ngoài margin','Bên ngoài border','Giữa hai trang HTML','Box model đi từ trong ra ngoài: content, padding, border, margin.');
q('p05','properties',1,'Muốn tạo khoảng cách bên ngoài border, dùng gì?','margin','padding','line-height','font-size','margin tạo khoảng cách ngoài hộp; padding tạo khoảng trống trong border.');
q('p06','properties',1,'Thuộc tính nào bo góc?','border-radius','corner-width','border-style','box-angle','border-radius xác định bán kính bo góc của hộp.');
q('p07','properties',1,'Thuộc tính nào điều khiển chiều cao dòng?','line-height','letter-spacing','font-style','text-indent','line-height đặt chiều cao hộp dòng, ảnh hưởng nhịp đọc của văn bản.');
q('p08','properties',1,'Trình duyệt thường xử lý khai báo color: banana; thế nào?','Bỏ qua khai báo không hợp lệ','Dừng đọc toàn bộ CSS','Đổi chữ thành màu vàng','Xóa phần tử HTML','Giá trị banana không hợp lệ cho color. Những khai báo hợp lệ khác vẫn được xử lý.');
q('p09','properties',2,'Width 180px, padding 20px, border 4px, content-box: rộng border-box là bao nhiêu?','228px','180px','204px','220px','Bề rộng = 180 + 20×2 + 4×2 = 228px. Margin chưa nằm trong phép tính.');
q('p10','properties',2,'Opacity:0.5 trên card ảnh hưởng đến đâu?','Card và toàn bộ nội dung con','Chỉ nền card','Chỉ đường viền','Chỉ phần tử con đầu','opacity áp dụng cho kết quả vẽ của cả phần tử và nội dung con. Màu nền có alpha chỉ thay đổi nền.');
q('p11','properties',2,'Với border-box, width:180px bao gồm gì?','Content, padding và border','Chỉ content','Content và margin','Mọi thứ kể cả margin','box-sizing:border-box tính padding và border trong width, nhưng không tính margin.');
q('p12','properties',2,'Box-shadow có tạo thêm chỗ trong normal flow không?','Không','Luôn có','Chỉ khi bóng màu đen','Chỉ trên grid item','Bóng được vẽ ngoài hộp nhưng không làm hộp chiếm thêm chỗ trong bố cục.');
q('p13','properties',2,'Overflow:auto thường làm gì khi nội dung tràn?','Cho cuộn khi cần','Luôn ẩn toàn bộ nội dung','Tăng font-size','Đưa hộp lên lớp cao nhất','auto cung cấp cơ chế cuộn khi nội dung vượt vùng hiển thị, tùy trục và môi trường.');
q('p14','properties',2,'Line-height không đơn vị, như 1.6, có lợi gì?','Tỉ lệ theo cỡ chữ của phần tử nhận','Khóa chiều cao dòng 1.6px','Tắt kế thừa font-size','Buộc mọi chữ rộng bằng nhau','Giá trị số được kế thừa và nhân với font-size của phần tử đang tính dòng.');
q('p15','properties',2,'Cú pháp biến CSS nào đúng?','--accent: #2359d8;','$accent = #2359d8;','var accent: blue;','@accent: blue;','Custom property bắt đầu bằng hai dấu gạch ngang và được đọc qua var().');
q('p16','properties',2,'Var(--accent, blue) có ý nghĩa gì?','Dùng blue khi --accent thiếu hoặc không dùng được','Luôn pha hai màu','Đặt biến accent thành blue','Tạo hai lớp nền','Đối số thứ hai là fallback cho custom property; không phải mọi lỗi giá trị property đều được fallback này sửa.');
q('p17','properties',3,'Clamp(16px, 3vw, 32px) giới hạn giá trị trong khoảng nào?','16px đến 32px','0px đến 3px','Luôn 32px','Luôn bằng 3vw','Khi min≤max, clamp giữ giá trị ưu tiên 3vw trong khoảng 16px–32px.');
q('p18','properties',3,'Cách viết calc hợp lệ nào có khoảng trắng cần thiết?','calc(100% - 2rem)','calc(100%-2rem)','calc(100% minus 2rem)','calc(100% : 2rem)','Phép cộng và trừ trong calc cần khoảng trắng hai bên toán tử để phân tích cú pháp chính xác.');
q('p19','properties',3,'Transform:translateX(20px) thường làm gì với normal flow?','Dời cách vẽ, giữ chỗ bố cục ban đầu','Đẩy mọi anh em sang phải 20px','Tăng width thêm 20px','Tăng margin-right thêm 20px','Transform thay đổi cách phần tử được vẽ; các hộp xung quanh không được sắp lại theo vị trí vẽ mới.');
q('p20','properties',3,'Để transition chạy, cần điều gì?','Một thuộc tính có thể chuyển tiếp thay đổi giá trị','Chỉ có display:block','Bắt buộc có JavaScript','Bắt buộc có @keyframes','Transition nội suy giá trị khi trạng thái thay đổi; JavaScript và keyframes không bắt buộc.');
q('p21','properties',3,'Cặp thuộc tính nào thường phù hợp cho chuyển động mượt?','transform và opacity','width và top trong mọi tình huống','display và font-family','margin và position không cần đo','Transform và opacity thường có thể được compositor xử lý hiệu quả; vẫn cần kiểm tra hiệu năng thực tế.');
q('p22','properties',3,'Media query nào hỗ trợ người muốn giảm chuyển động?','@media (prefers-reduced-motion: reduce)','@media (animation: off)','@media (motion: stop)','@media (screen: quiet)','prefers-reduced-motion:reduce phản ánh tùy chọn giảm chuyển động của người dùng.');
q('p23','properties',3,'@keyframes dùng để làm gì?','Định nghĩa các mốc trạng thái của animation','Đổi thứ tự DOM','Khai báo thư viện JavaScript','Tăng ưu tiên selector','Keyframes mô tả các mốc trạng thái; animation gắn chuỗi này vào phần tử.');
q('p24','properties',3,'Flex item chứa chuỗi dài không co lại; thuộc tính nào thường cần kiểm tra?','min-width: 0','font-weight: 0','z-index: -1','position: fixed','min-width:auto có thể giữ kích thước tối thiểu theo nội dung. min-width:0 cho phép co item, kết hợp xử lý ngắt dòng.');
q('l01','layout',1,'Display:flex thường biến những phần tử nào thành flex item?','Các phần tử con trực tiếp','Mọi hậu duệ ở mọi cấp','Chỉ thẻ div','Chỉ phần tử đầu tiên','Các con trực tiếp tham gia flex layout của container; con sâu hơn giữ ngữ cảnh bố cục riêng.');
q('l02','layout',1,'Display:grid chủ yếu phù hợp cho bố cục nào?','Hai chiều: hàng và cột','Chỉ một dòng chữ','Chỉ chồng lớp tuyệt đối','Chỉ các ảnh nền','Grid cung cấp hệ thống track theo hàng và cột.');
q('l03','layout',1,'Thuộc tính nào tạo khoảng cách giữa các item trong Flexbox và Grid?','gap','font-gap','border-space','item-margin-auto','gap tạo khoảng cách giữa item hoặc track, không thêm khoảng ngoài cùng như padding.');
q('l04','layout',1,'Trong Flexbox, justify-content tác động theo trục nào?','Trục chính','Luôn theo chiều ngang','Luôn theo chiều dọc','Trục z','Trục chính do flex-direction quyết định; không luôn là chiều ngang.');
q('l05','layout',1,'Flex-direction:column trong writing-mode ngang làm trục chính đi theo hướng nào?','Từ trên xuống','Từ trái sang phải','Từ phải sang trái','Theo trục z','Column chuyển trục chính theo trục block; trong writing-mode ngang phổ biến là từ trên xuống.');
q('l06','layout',1,'Khai báo nào tạo ba cột bằng tỉ lệ trong Grid?','grid-template-columns: repeat(3, 1fr)','grid-columns: 3','display: three-columns','flex-direction: 3fr','repeat(3,1fr) khai báo ba track chia không gian theo tỉ lệ bằng nhau, có xét kích thước tối thiểu.');
q('l07','layout',1,'Khai báo nào cho phép flex item xuống dòng?','flex-wrap: wrap','line-break: flex','display: wrap','grid-wrap: yes','flex-wrap:wrap cho phép tạo thêm dòng flex khi không đủ chỗ.');
q('l08','layout',1,'Display:none khác visibility:hidden thế nào?','Display:none không giữ hộp trong bố cục','Display:none luôn giữ chỗ','Visibility:hidden luôn xóa DOM','Hai cách giống hoàn toàn','visibility:hidden thường vẫn giữ hộp bố cục; display:none không tạo hộp. Cả hai đều không xóa node DOM.');
q('l09','layout',2,'Align-items trong Flexbox chủ yếu căn theo trục nào?','Trục chéo','Luôn chiều ngang','Luôn chiều dọc','Trục thời gian','Trục chéo vuông góc trục chính; đổi flex-direction sẽ đổi hướng của hai trục.');
q('l10','layout',2,'1fr trong Grid thể hiện điều gì?','Một phần theo tỉ lệ của không gian khả dụng','Đúng một pixel','Một phần trăm viewport','Một hàng cố định','fr là đơn vị linh hoạt phân chia không gian track khả dụng sau các ràng buộc khác.');
q('l11','layout',2,'Flex:1 1 120px có flex-basis là gì?','120px','1px','0px','100%','Thứ tự ba giá trị là flex-grow, flex-shrink, flex-basis.');
q('l12','layout',2,'Hai item grow 1 và 2 luôn có chiều rộng cuối cùng tỉ lệ 1:2?','Không; grow chia phần khoảng trống còn lại','Có, trong mọi trường hợp','Có, chỉ cần display:block','Không; grow không có tác dụng','Chiều rộng cuối còn phụ thuộc flex-basis, min/max, shrink và các ràng buộc khác.');
q('l13','layout',2,'Grid-column:1 / -1 thường làm gì?','Chiếm từ đường đầu tới đường cuối explicit grid','Đẩy item ra khỏi grid','Chiếm đúng một cột','Đảo thứ tự DOM','-1 tham chiếu đường cuối của explicit grid, không có nghĩa là cột âm ngoài grid.');
q('l14','layout',2,'Grid-column:span 2 nghĩa là gì?','Item chiếm hai cột','Container có hai cột','Item luôn ở cột thứ hai','Khoảng cách là 2px','span xác định số track item sẽ chiếm, không tự định nghĩa số cột container.');
q('l15','layout',2,'Position:absolute thường tham chiếu tổ tiên nào trong trường hợp đơn giản?','Tổ tiên gần nhất có position khác static','Luôn body','Luôn viewport','Phần tử anh em trước đó','Một positioned ancestor thường tạo containing block; transform và vài thuộc tính khác cũng có thể tạo mốc.');
q('l16','layout',2,'Position:relative có giữ chỗ ban đầu trong normal flow không?','Có','Không bao giờ','Chỉ khi z-index âm','Chỉ khi có display:grid','relative giữ vị trí trong luồng; offset thay đổi vị trí vẽ so với vị trí ban đầu.');
q('l17','layout',3,'Sticky thường cần gì để bắt đầu bám theo trục dọc?','Ngưỡng như top:0 và không gian để di chuyển','Chỉ z-index:9999','Bắt buộc width:100vw','Bắt buộc JavaScript','Sticky phụ thuộc inset, ancestor cuộn và giới hạn containing block; top:0 một mình không đảm bảo trong mọi bố cục.');
q('l18','layout',3,'Z-index:9999 có luôn vượt mọi phần tử của trang?','Không, còn phụ thuộc stacking context','Có, luôn luôn','Chỉ trên màn hình lớn','Chỉ với text','z-index được so sánh trong ngữ cảnh xếp chồng; con không tự thoát khỏi stacking context của cha.');
q('l19','layout',3,'Container query khác media query về kích thước thế nào?','Có thể xét container thay vì viewport','Luôn xét độ phân giải camera','Chỉ hoạt động với JavaScript','Là tên khác của hover','Size container query dựa trên query container phù hợp; media query kích thước thường dựa trên viewport.');
q('l20','layout',3,'Minmax(0,1fr) thường hữu ích hơn 1fr ở điểm nào?','Cho track co dưới kích thước min-content','Luôn làm track rộng gấp đôi','Tắt Grid','Xóa tất cả gap','Giá trị tối thiểu 0 tránh tối thiểu auto của 1fr giữ track quá rộng do nội dung.');
q('l21','layout',3,'Auto-fit khác auto-fill thế nào khi có track trống?','Auto-fit thu gọn track trống','Auto-fit luôn tạo đúng ba cột','Auto-fill xóa nội dung thừa','Hai giá trị giống trong mọi trường hợp','Auto-fill giữ các track trống được tạo, còn auto-fit thu gọn chúng để các track có nội dung dùng thêm chỗ.');
q('l22','layout',3,'Một tên vùng trong grid-template-areas phải tạo hình gì?','Hình chữ nhật','Bất kỳ hình nào','Chỉ hình tròn','Chỉ một đường chéo','Các ô cùng tên phải tạo thành một vùng chữ nhật liên tục; nếu sai, khai báo không hợp lệ.');
q('l23','layout',3,'Lợi ích của minmax(min(100%,160px),1fr) là gì?','Giảm nguy cơ tràn container hẹp hơn 160px','Buộc mọi cột luôn đúng 160px','Tắt tính responsive','Luôn tạo 100 cột','min(100%,160px) cho kích thước tối thiểu không vượt chiều rộng container, hữu ích cho lưới hẹp.');
q('l24','layout',3,'Dùng order trong Flexbox có đổi thứ tự DOM không?','Không; thứ tự đọc và focus thường vẫn theo DOM','Có; di chuyển node HTML','Có; sửa luôn tab order','Chỉ đổi DOM trên điện thoại','Đổi thứ tự thị giác có thể gây lệch với thứ tự đọc/focus. Thiết kế DOM hợp lý trước.');
const REPAIRS=[
{id:'r1',topic:'selector',title:'Card nào được chọn?',goal:'Chỉ card Nổi bật có nền #2359d8. Hai card khác giữ màu nền ban đầu.',html:'<div class="gallery"><article class="card">Cơ bản</article><article class="card featured">Nổi bật</article><article class="card">Ôn tập</article></div>',css:'.card {\n  background: #2359d8;\n}',solution:'.card.featured {\n  background: #2359d8;\n}',hint:'Chọn phần tử có đồng thời card và featured.',test:'featured'},
{id:'r2',topic:'selector',title:'Trạng thái bị bỏ quên',goal:'Chỉ nút disabled có opacity 0.4; nút còn lại có opacity 1.',html:'<button class="demo-button">Gửi bài</button> <button class="demo-button" disabled>Đang khóa</button>',css:'.demo-button {\n  opacity: 0.4;\n}',solution:'.demo-button:disabled {\n  opacity: 0.4;\n}',hint:'HTML có sẵn thuộc tính disabled; có pseudo-class tương ứng.',test:'disabled'},
{id:'r3',topic:'selector',title:'Đi quá sâu vào cây HTML',goal:'Hai li cấp đầu có màu chữ #2359d8; li lồng bên trong giữ màu #17243b.',html:'<ul class="menu"><li>Selector<ul><li>Class lồng bên trong</li></ul></li><li>Properties</li></ul>',css:'.menu li {\n  color: #2359d8;\n}',solution:'.menu > li {\n  color: #2359d8;\n}',hint:'Dấu cách chọn hậu duệ mọi cấp. Dấu nào chỉ chọn con trực tiếp?',test:'child'},
{id:'r4',topic:'properties',title:'Chiếc hộp phình to',goal:'Giữ width:180px, padding:20px, border:4px; chiều rộng đo ở mép border phải bằng 180px.',html:'<div class="box">Đúng 180px?</div>',css:'.box {\n  width: 180px;\n  padding: 20px;\n  border: 4px solid #2359d8;\n  box-sizing: content-box;\n}',solution:'.box {\n  width: 180px;\n  padding: 20px;\n  border: 4px solid #2359d8;\n  box-sizing: border-box;\n}',hint:'Thay đổi cách tính width, không cắt bớt padding hoặc border.',test:'box'},
{id:'r5',topic:'properties',title:'Nội dung vượt rào',goal:'Giữ hộp cao 80px, đặt overflow-y:auto để đọc toàn bộ nội dung bằng cuộn.',html:'<div class="reading">CSS là ngôn ngữ tạo phong cách cho trang web. Nội dung dài cần được đọc đầy đủ. Đừng chỉ ẩn nội dung để làm giao diện gọn hơn. Hãy cho người dùng một cách cuộn để khám phá toàn bộ thông tin ở đây, kể cả khi kích thước hộp nhỏ và màn hình hẹp.</div>',css:'.reading {\n  height: 80px;\n  width: 200px;\n  overflow: hidden;\n  padding: 10px;\n}',solution:'.reading {\n  height: 80px;\n  width: 200px;\n  overflow-y: auto;\n  padding: 10px;\n}',hint:'auto tạo cơ chế cuộn khi nội dung tràn.',test:'overflow'},
{id:'r6',topic:'properties',title:'Một biến, hai thành phần',goal:'Đổi --accent thành #166347 để cả tiêu đề và nút cùng có màu mới.',html:'<h3 class="heading">Một hệ thống nhất quán</h3><button class="demo-button">Bắt đầu</button>',css:':root { --accent: #2359d8; }\n.heading { color: var(--accent); }\n.demo-button { background: var(--accent); }',solution:':root { --accent: #166347; }\n.heading { color: var(--accent); }\n.demo-button { background: var(--accent); }',hint:'Sửa một nơi định nghĩa biến trên phần tử gốc.',test:'variable'},
{id:'r7',topic:'layout',title:'Tìm lại tâm điểm',goal:'Dùng Flexbox đặt ô A vào chính giữa stage theo cả hai trục, stage cao 180px.',html:'<div class="stage"><div class="tile">A</div></div>',css:'.stage {\n  display: flex;\n  height: 180px;\n  justify-content: flex-start;\n  align-items: flex-start;\n}',solution:'.stage {\n  display: flex;\n  height: 180px;\n  justify-content: center;\n  align-items: center;\n}',hint:'Cần căn cả trục chính và trục chéo.',test:'center'},
{id:'r8',topic:'layout',title:'Lưới ba cột thất lạc',goal:'Dùng CSS Grid tạo 3 cột bằng nhau, gap 12px; 6 ô thành 2 hàng.',html:TILES,css:'.stage {\n  display: grid;\n  grid-template-columns: 1fr;\n  gap: 12px;\n}',solution:'.stage {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 12px;\n}',hint:'Khai báo mẫu ba track theo tỉ lệ bằng nhau.',test:'grid'},
{id:'r9',topic:'layout',title:'Card nổi bật chiếm sóng',goal:'Giữ Grid 3 cột và gap 12px; cho ô A chiếm 2 cột, các ô khác chiếm 1 cột.',html:TILES,css:'.stage {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 12px;\n}\n.tile:first-child {\n  grid-column: span 1;\n}',solution:'.stage {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 12px;\n}\n.tile:first-child {\n  grid-column: span 2;\n}',hint:'grid-column có thể dùng span để chiếm nhiều track.',test:'span'}
];
