from flask import Flask, render_template, request, jsonify
import requests
import random
from datetime import datetime
import os

app = Flask(__name__)

# 날씨 API 설정
WEATHER_API_KEY = os.environ.get('WEATHER_API_KEY', 'your-api-key-here')
WEATHER_API_URL = 'https://api.openweathermap.org/data/2.5/weather'

# Mock 제품 데이터베이스 (실제로는 DB나 외부 API 사용)
MOCK_PRODUCTS = {
    'outerwear': {
        'winter': [
            {'name': '롱 패딩 코트', 'brand': 'Musinsa Standard', 'price': 189000, 
             'color': 'black', 'image': 'https://via.placeholder.com/300x400/333333/FFFFFF?text=Long+Padding+Coat',
             'link': 'https://example.com/product1'},
            {'name': '오버사이즈 터틀넥', 'brand': '29cm', 'price': 99000,
             'color': 'beige', 'image': 'https://via.placeholder.com/300x400/F5F5DC/000000?text=Oversized+Turtle',
             'link': 'https://example.com/product2'}
        ],
        'summer': [
            {'name': '린넨 블레이저', 'brand': 'W Concept', 'price': 159000,
             'color': 'white', 'image': 'https://via.placeholder.com/300x400/FFFFFF/000000?text=Linen+Blazer',
             'link': 'https://example.com/product3'},
            {'name': '면 카디건', 'brand': 'Zigzag', 'price': 79000,
             'color': 'khaki', 'image': 'https://via.placeholder.com/300x400/6B8E23/FFFFFF?text=Cotton+Cardigan',
             'link': 'https://example.com/product4'}
        ]
    },
    'tops': {
        'winter': [
            {'name': '터틀넥 니트', 'brand': 'Musinsa Standard', 'price': 89000,
             'color': 'navy', 'image': 'https://via.placeholder.com/300x400/000080/FFFFFF?text=Turtle+Neck',
             'link': 'https://example.com/product5'},
            {'name': '후드 집업', 'brand': '29cm', 'price': 129000,
             'color': 'gray', 'image': 'https://via.placeholder.com/300x400/808080/FFFFFF?text=Hoody+Zip',
             'link': 'https://example.com/product6'}
        ],
        'summer': [
            {'name': '린넨 셔츠', 'brand': 'W Concept', 'price': 99000,
             'color': 'beige', 'image': 'https://via.placeholder.com/300x400/F5F5DC/000000?text=Linen+Shirt',
             'link': 'https://example.com/product7'},
            {'name': '화이트 티셔츠', 'brand': 'Zigzag', 'price': 39000,
             'color': 'white', 'image': 'https://via.placeholder.com/300x400/FFFFFF/000000?text=White+T-Shirt',
             'link': 'https://example.com/product8'}
        ]
    },
    'bottoms': {
        'winter': [
            {'name': '슬림핏 데님', 'brand': 'Musinsa Standard', 'price': 119000,
             'color': 'blue', 'image': 'https://via.placeholder.com/300x400/0000FF/FFFFFF?text=Slim+Jeans',
             'link': 'https://example.com/product9'},
            {'name': '슬랙스', 'brand': '29cm', 'price': 149000,
             'color': 'black', 'image': 'https://via.placeholder.com/300x400/000000/FFFFFF?text=Slacks',
             'link': 'https://example.com/product10'}
        ],
        'summer': [
            {'name': '치노 팬츠', 'brand': 'W Concept', 'price': 109000,
             'color': 'khaki', 'image': 'https://via.placeholder.com/300x400/6B8E23/FFFFFF?text=Chino+Pants',
             'link': 'https://example.com/product11'},
            {'name': '와이드 팬츠', 'brand': 'Zigzag', 'price': 89000,
             'color': 'beige', 'image': 'https://via.placeholder.com/300x400/F5F5DC/000000?text=Wide+Pants',
             'link': 'https://example.com/product12'}
        ]
    },
    'shoes': {
        'winter': [
            {'name': '첼시 부츠', 'brand': 'Musinsa Standard', 'price': 189000,
             'color': 'brown', 'image': 'https://via.placeholder.com/300x400/8B4513/FFFFFF?text=Chelsea+Boots',
             'link': 'https://example.com/product13'},
            {'name': '스니커즈', 'brand': '29cm', 'price': 149000,
             'color': 'white', 'image': 'https://via.placeholder.com/300x400/FFFFFF/000000?text=Sneakers',
             'link': 'https://example.com/product14'}
        ],
        'summer': [
            {'name': '로퍼', 'brand': 'W Concept', 'price': 159000,
             'color': 'brown', 'image': 'https://via.placeholder.com/300x400/8B4513/FFFFFF?text=Loafers',
             'link': 'https://example.com/product15'},
            {'name': '슬라이드', 'brand': 'Zigzag', 'price': 49000,
             'color': 'black', 'image': 'https://via.placeholder.com/300x400/000000/FFFFFF?text=Slides',
             'link': 'https://example.com/product16'}
        ]
    }
}

# 코디 추천 엔진
class OutfitRecommendationEngine:
    def __init__(self):
        self.styles = {
            'casual': {
                'description': '편안하고 캐주얼한 느낌',
                'tags': ['casual', 'comfortable', 'relaxed']
            },
            'minimal': {
                'description': '심플하고 미니멀한 스타일',
                'tags': ['minimal', 'simple', 'clean']
            },
            'street': {
                'description': '스트릿 감성의 트렌디한 스타일',
                'tags': ['street', 'trendy', 'urban']
            },
            'formal': {
                'description': '정장 또는 비즈니스 룩',
                'tags': ['formal', 'business', 'professional']
            },
            'romantic': {
                'description': '로맨틱하고 우아한 스타일',
                'tags': ['romantic', 'elegant', 'feminine']
            }
        }
        
        self.events = {
            'date': {
                'vibe': 'romantic',
                'description': '데이트에 완벽한 룩',
                'formality': 3
            },
            'work': {
                'vibe': 'professional',
                'description': '출근용 프로페셔널 룩',
                'formality': 4
            },
            'travel': {
                'vibe': 'casual',
                'description': '여행에 적합한 편안한 룩',
                'formality': 2
            },
            'hangout': {
                'vibe': 'casual',
                'description': '친구들과의 모임용 룩',
                'formality': 1
            }
        }
    
    def determine_season(self, temp):
        """온도에 따라 계절 결정"""
        if temp < 10:
            return 'winter'
        elif temp < 20:
            return 'spring_autumn'
        else:
            return 'summer'
    
    def generate_outfit(self, temp, feels_like, rain_prob, style, event, humidity=None, wind=None):
        """날씨와 스타일을 기반으로 코디 생성"""
        season = self.determine_season(feels_like)
        event_info = self.events.get(event, self.events['hangout'])
        
        # 계절에 따른 카테고리 선택
        category_key = 'winter' if season == 'winter' else 'summer'
        
        # 룰 기반 필터링
        outfit_items = {}
        
        # 아우터 선택
        if temp < 15:
            outfit_items['outerwear'] = random.choice(MOCK_PRODUCTS['outerwear'].get(category_key, []))
        elif rain_prob > 40:
            outfit_items['outerwear'] = random.choice(MOCK_PRODUCTS['outerwear'].get(category_key, []))
        
        # 상의 선택
        outfit_items['tops'] = random.choice(MOCK_PRODUCTS['tops'].get(category_key, []))
        
        # 하의 선택
        outfit_items['bottoms'] = random.choice(MOCK_PRODUCTS['bottoms'].get(category_key, []))
        
        # 신발 선택
        if rain_prob > 40 and temp < 20:
            # 우천일 때는 부츠 또는 방수 신발 우선
            shoes_category = 'winter'
        else:
            shoes_category = category_key
        outfit_items['shoes'] = random.choice(MOCK_PRODUCTS['shoes'].get(shoes_category, []))
        
        # 코디 설명 생성
        outfit_name = self._generate_outfit_name(style, event_info)
        outfit_description = self._generate_description(temp, rain_prob, style, event_info)
        
        return {
            'name': outfit_name,
            'items': outfit_items,
            'description': outfit_description,
            'styling_tip': self._generate_styling_tip(temp, rain_prob, style, event_info)
        }
    
    def _generate_outfit_name(self, style, event_info):
        """코디 이름 생성"""
        style_names = {
            'casual': '캐주얼',
            'minimal': '미니멀',
            'street': '스트릿',
            'formal': '포멀',
            'romantic': '로맨틱'
        }
        
        event_names = {
            'date': '데이트',
            'work': '비즈니스',
            'travel': '트래블',
            'hangout': '모임'
        }
        
        return f"{style_names.get(style, style)} {event_info.get('name', '')}"
    
    def _generate_description(self, temp, rain_prob, style, event_info):
        """코디 설명 생성"""
        temp_desc = ""
        if temp < 5:
            temp_desc = "추운 날씨에 적합한 따뜻한 룩"
        elif temp < 10:
            temp_desc = "쌀쌀한 날씨를 위한 레이어드 룩"
        elif temp < 20:
            temp_desc = "선선한 날씨에 완벽한 코디"
        else:
            temp_desc = "따뜻한 날씨에 시원한 룩"
        
        if rain_prob > 40:
            temp_desc += ", 우천 대비 포함"
        
        style_desc = self.styles.get(style, {}).get('description', '')
        event_desc = event_info.get('description', '')
        
        return f"{temp_desc}. {style_desc}. {event_desc}."
    
    def _generate_styling_tip(self, temp, rain_prob, style, event_info):
        """스타일링 팁 생성"""
        tips = []
        
        if rain_prob > 40:
            tips.append("🌂 우산을 챙기시고, 방수 소재의 아우터를 추천해요")
        if temp < 10:
            tips.append("🧥 두툼한 아우터와 목도리가 포인트예요")
        if temp > 25:
            tips.append("☀️ 통풍이 잘 되는 소재를 선택하세요")
        
        style_tips = {
            'casual': "💙 편안한 핏과 부드러운 소재로 데일리룩을 완성",
            'minimal': "⚪️ 모노톤 컬러로 심플하면서도 세련됨을",
            'street': "🎧 볼륨감 있는 실루엣으로 스트릿 감각 UP",
            'formal': "👔 깔끔한 라인과 질감 있는 소재로 프로페셔널",
            'romantic': "💕 플로럴 또는 부드러운 컬러로 여성미 강조"
        }
        tips.append(style_tips.get(style, ''))
        
        return " ".join(tips)

# Flask 앱 설정
engine = OutfitRecommendationEngine()

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/api/get-weather', methods=['POST'])
def get_weather():
    """날씨 정보 가져오기"""
    try:
        data = request.json
        location = data.get('location', 'Seoul')
        
        # OpenWeatherMap API 호출
        params = {
            'q': location,
            'appid': WEATHER_API_KEY,
            'units': 'metric',
            'lang': 'kr'
        }
        
        response = requests.get(WEATHER_API_URL, params=params)
        
        if response.status_code == 200:
            weather_data = response.json()
            
            # 필요한 정보 추출
            weather_info = {
                'temperature': weather_data['main']['temp'],
                'feels_like': weather_data['main']['feels_like'],
                'humidity': weather_data['main']['humidity'],
                'wind_speed': weather_data.get('wind', {}).get('speed', 0),
                'rain_probability': weather_data.get('rain', {}).get('1h', 0) if 'rain' in weather_data else 0,
                'weather_main': weather_data['weather'][0]['main'],
                'weather_description': weather_data['weather'][0]['description'],
                'city': weather_data['name']
            }
            
            return jsonify({'success': True, 'data': weather_info})
        else:
            # API 실패 시 mock 데이터 반환
            return jsonify({
                'success': True,
                'data': {
                    'temperature': 18,
                    'feels_like': 17,
                    'humidity': 60,
                    'wind_speed': 3.5,
                    'rain_probability': 20,
                    'weather_main': 'Clear',
                    'weather_description': '맑음',
                    'city': 'Seoul'
                }
            })
            
    except Exception as e:
        # 에러 발생 시 mock 데이터 반환
        return jsonify({
            'success': True,
            'data': {
                'temperature': 18,
                'feels_like': 17,
                'humidity': 60,
                'wind_speed': 3.5,
                'rain_probability': 20,
                'weather_main': 'Clear',
                'weather_description': '맑음',
                'city': 'Seoul'
            }
        })

@app.route('/api/get-outfits', methods=['POST'])
def get_outfits():
    """코디 추천 가져오기"""
    try:
        data = request.json
        
        # 사용자 입력
        location = data.get('location', 'Seoul')
        event = data.get('event', 'hangout')
        style = data.get('style', 'casual')
        date_time = data.get('date_time', datetime.now().isoformat())
        
        # 날씨 정보 가져오기
        weather_params = {'location': location}
        weather_response = requests.post('http://localhost:5000/api/get-weather', 
                                        json=weather_params)
        
        if weather_response.status_code == 200:
            weather_data = weather_response.json()['data']
            temp = weather_data['temperature']
            feels_like = weather_data['feels_like']
            rain_prob = weather_data['rain_probability']
            humidity = weather_data['humidity']
            wind = weather_data['wind_speed']
        else:
            # 기본 날씨 데이터
            temp = 18
            feels_like = 17
            rain_prob = 20
            humidity = 60
            wind = 3.5
        
        # 3가지 코디 생성
        outfits = []
        for i in range(3):
            outfit = engine.generate_outfit(
                temp=temp,
                feels_like=feels_like,
                rain_prob=rain_prob,
                style=style,
                event=event,
                humidity=humidity,
                wind=wind
            )
            outfits.append(outfit)
        
        return jsonify({
            'success': True,
            'outfits': outfits,
            'weather_info': weather_data if weather_response.status_code == 200 else None
        })
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)

