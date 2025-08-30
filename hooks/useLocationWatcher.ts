import { setError, setLoading, setStores } from '@/redux/slice/storesSlice';
import { RootState } from '@/redux/store';
import axios from 'axios';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

export function useLocationWatcher() {
  const location = useSelector((state: RootState) => state.location);
  const dispatch = useDispatch();

  useEffect(() => {
    if (!location.name) return;

    dispatch(setLoading(true));

    const url = `https://api.shopapmall.com/v1/home/stores?page=1&per_page=20&mall_listed_only=true&latitude=12.93622047793457&longitude=77.6984100374739&radius=10&sort_by=distance&sort_order=asc`;

    axios.get(url)
      .then(res => {
        console.log('response',res)
        dispatch(setStores(res?.data?.stores));
      })
      .catch(err => {
        dispatch(setError(err.message));
        console.error(err);
      });
  }, [location.name]);
}
