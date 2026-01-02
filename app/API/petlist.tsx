import { useEffect } from 'react';
import {getAllPets} from '../API/pets';
import api from './index';

const [pets, setPets] = useState([]);
const [Loading, setLoading] = useState(true);

useEffect(() => {
    const fetchPets = async () => {
        try {
        const data = await getAllPets();
        setPets(data);
        setLoading(false);
        } catch (error) {
        console.error('Error fetching pets:', error

        );
        setLoading(false);
        }
    };
    fetchPets();
    }, []);
      
}
