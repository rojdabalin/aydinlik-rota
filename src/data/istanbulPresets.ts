import { PresetLocation } from '../types';

// Coordinates are approximate public landmarks; selected points can be refined on the map.
export const ISTANBUL_PRESETS: PresetLocation[] = [
  { id: 'kadikoy-rihtim', name: 'Kadıköy Rıhtım', district: 'Kadıköy', coordinates: [40.9911, 29.0233], category: 'transport' },
  { id: 'moda-sahil', name: 'Moda Sahili', district: 'Kadıköy', coordinates: [40.9794, 29.0258], category: 'park' },
  { id: 'uskudar-meydan', name: 'Üsküdar Meydanı', district: 'Üsküdar', coordinates: [41.0268, 29.0156], category: 'transport' },
  { id: 'besiktas-iskele', name: 'Beşiktaş Meydanı', district: 'Beşiktaş', coordinates: [41.0434, 29.0076], category: 'transport' },
  { id: 'taksim', name: 'Taksim Meydanı', district: 'Beyoğlu', coordinates: [41.0369, 28.9850], category: 'landmark' },
  { id: 'mecidiyekoy', name: 'Mecidiyeköy Meydanı', district: 'Şişli', coordinates: [41.0672, 28.9923], category: 'transport' },
  { id: 'eminonu', name: 'Eminönü Meydanı', district: 'Fatih', coordinates: [41.0175, 28.9707], category: 'transport' },
  { id: 'umraniye', name: 'Ümraniye Meydanı', district: 'Ümraniye', coordinates: [41.0252, 29.1070], category: 'landmark' },
  { id: 'maltepe', name: 'Maltepe Meydanı', district: 'Maltepe', coordinates: [40.9358, 29.1344], category: 'landmark' },
  { id: 'sile', name: 'Şile Merkez', district: 'Şile', coordinates: [41.1758, 29.6115], category: 'landmark' },
  { id: 'sariyer', name: 'Sarıyer Meydanı', district: 'Sarıyer', coordinates: [41.1658, 29.0504], category: 'landmark' },
  { id: 'bakirkoy', name: 'Bakırköy Meydanı', district: 'Bakırköy', coordinates: [40.9776, 28.8725], category: 'landmark' },
  { id: 'silivri', name: 'Silivri Sahili', district: 'Silivri', coordinates: [41.0736, 28.2469], category: 'park' },
];
